#!/usr/bin/env python3
"""Regression checks for shared, scope-specific inventory and staging metadata."""
import runpy
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
stage=runpy.run_path(str(ROOT/"scripts/stage-fysen-nordic-wave7-10.py"))
fields=stage["review_metadata_fields"]

class ReviewMetadataTests(unittest.TestCase):
    def test_every_scope_has_service_label(self):
        for wave,slug,service,count,*source in stage["SCOPE"]:
            with self.subTest(slug=slug,service=service):
                self.assertIn(service,stage["LABEL"])
        self.assertEqual(stage["LABEL"]["weekday-lunch"],"Lunsj på hverdager")

    def test_daily_menu_metadata_is_scoped(self):
        menu,row=fields("sturehof-stureplan-stockholm","a-la-carte")
        self.assertIn("sourceDeclaredMenuDate",menu)
        self.assertNotIn("sourceDeclaredMenuDate",fields("sturehof-stureplan-stockholm","lunch")[0])
        self.assertNotIn("sourceDeclaredMenuDate",fields("other","a-la-carte")[0])
        self.assertNotIn("validFrom",row)

    def test_weekly_row_dates_are_scoped(self):
        menu,row=fields("luzette-centralplan-stockholm","weekly-lunch")
        self.assertTrue({"validFrom","validUntil"}<=row)
        self.assertNotIn("validFrom",fields("luzette-centralplan-stockholm","dinner")[1])
        self.assertNotIn("validFrom",fields("other","weekly-lunch")[1])
        self.assertNotIn("sourceDeclaredMenuDate",menu)

    def test_current_review_metadata_is_accepted(self):
        for wave,slug,service in [(6,"sturehof-stureplan-stockholm","a-la-carte"),
                                  (12,"bistro-bestick-bryggargatan-stockholm","weekday-lunch"),
                                  (18,"luzette-centralplan-stockholm","weekly-lunch")]:
            _,menu,_=stage["review"](wave,slug,service)
            menu_fields,row_fields=fields(slug,service)
            self.assertTrue(set(menu)<=menu_fields)
            self.assertTrue(all(set(row)<=row_fields for row in menu["items"]))

    def test_seahorse_scopes_pass_exact_proof_and_reject_drift(self):
        slug="sea-horse-kapteeninkatu-helsinki"
        for service,count in (("starters",10),("ordinary-main-courses",11),("side-dishes",2),("desserts",7),("set-menu",2)):
            _,menu,_=stage["review"](7,slug,service)
            unit="three-course-total" if service=="set-menu" else "supplement" if service=="side-dishes" else "individual"
            proof={"restaurantSlug":slug,"items":[dict(r,activationBlocked="christmas-lunch-ordinary-service-unverified",seasonalLunchException="7–23 December, weekdays 12:00–16:00; year not explicit",priceScope=unit) for r in menu["items"]]}
            self.assertEqual(stage["compare"](menu,proof,count),menu["items"])
            with self.assertRaises(ValueError):
                stage["compare"](dict(menu,scope="unknown"),proof,count)
            with self.assertRaises(ValueError):
                stage["compare"](menu,dict(proof,items=[dict(r,activationBlocked="") for r in proof["items"]]),count)

    def test_sturehof_scope_remains_same_day_only(self):
        slug="sturehof-stureplan-stockholm"
        _,menu,_=stage["review"](6,slug,"a-la-carte")
        day=menu["sourceDeclaredMenuDate"]
        proof={"restaurantSlug":slug,"observedAt":day+"T12:00:00Z","sourceDeclaredMenuDate":day,"items":[dict(r,sourceDeclaredMenuDate=day,validFrom=day,validUntil=day,activationBlocked="daily-menu-snapshot-not-current-availability") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,len(menu["items"])),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,scope="unknown"),proof,len(menu["items"]))
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,observedAt="2026-12-08T12:00:00Z"),len(menu["items"]))

    def test_kb_weekly_scope_is_not_generic_child_scope(self):
        slug="konstnarsbaren-smalandsgatan-stockholm"
        _,menu,_=stage["review"](13,slug,"weekly-lunch")
        proof={"restaurantSlug":slug,"items":[dict(r,validity="weekly-exact-dates-not-stated",activationBlocked="confirm-week-and-service") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,4),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,scope="unknown"),proof,4)

    def test_kb_dated_lunch_requires_same_day_and_hold(self):
        slug="konstnarsbaren-smalandsgatan-stockholm"
        _,menu,_=stage["review"](13,slug,"dated-lunch")
        day=menu["validFrom"]
        proof={"restaurantSlug":slug,"observedAt":day+"T12:00:00Z","items":[dict(r,validFrom=day,validUntil=day,activationBlocked="daily-special-observation-not-current-availability") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,1),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,observedAt="2026-12-09T12:00:00Z"),1)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(proof["items"][0],activationBlocked="")]),1)

    def test_sorgenfri_does_not_assign_elf_period_to_santa(self):
        slug="cafe-sorgenfri-brolaeggerstraede-kobenhavn"
        _,menu,_=stage["review"](7,slug,"christmas")
        self.assertNotIn("validFrom",menu)
        self.assertNotIn("validUntil",menu)
        override={"from":"2026-11-20","through":"2026-12-19","days":[5,6],"start":"14:30","timezone":"Europe/Copenhagen","exclusiveMenu":"santa-christmas-menu"}
        rows=[]
        for r in menu["items"]:
            item=dict(r,activationBlocked="christmas-price-observation-service-conflict",elfServiceConflict=True,elfDeclaredPeriod="2026-11-13/2026-12-30",santaValidity="not-explicit",preorderRequired=True,cancellationHours=24,seasonalOverride=override,closureNotice="23-27/12;31/12;1/1")
            if "portion" in r:
                item.update(priceScope="per-person-set-menu",minimumPersons=2,quotedDayBand=r["portion"])
            else:
                item.update(priceScope="platter-supplement-per-person",packageOnly=True)
            rows.append(item)
        proof={"restaurantSlug":slug,"items":rows}
        self.assertEqual(stage["compare"](menu,proof,5),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,validFrom="2026-11-13",validUntil="2026-12-30"),proof,5)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(r,santaValidity="2026-11-13/2026-12-30") for r in rows]),5)

if __name__=="__main__":
    unittest.main()
