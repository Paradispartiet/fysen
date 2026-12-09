# Fysen – import av tidligere rettbilder

Last opp de elleve innvendige ZIP-filene fra `fysen-samlet-bildeimport-47-retter.zip`. Du kan laste opp én, flere eller alle om gangen. Ikke last opp den ytre ZIP-filen. Hver innvendige ZIP er under 25 MB.

Hver opplasting kontrolleres mot fastlåste filstørrelser og SHA-256. Delvise opplastinger arkiveres ikke før alle elleve pakkene er mottatt. Arbeidsflyten viser hvilke pakker som mangler. Når alle er på plass, dekodes og kontrolleres alle 147 bildefiler før de bevares på importgrenen. Den aktive bildekatalogen endres ikke. En egen PR og visuell godkjenning kreves før aktivering.

Automatisert overføring: pakken kan også leveres som sekvensielle binærblokker under `parts/<pakkenavn>/000.part`, `001.part`, osv. Importmotoren setter sammen blokkene og verifiserer hele ZIP-filens opprinnelige størrelse og SHA-256 før arkivering. Ingen delvis pakke aktiveres.
