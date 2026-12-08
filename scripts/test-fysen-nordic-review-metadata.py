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

if __name__=="__main__":
    unittest.main()
