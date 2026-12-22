/**
 * Fotografien von Unsplash (https://unsplash.com, Unsplash License).
 * Die Bilder dienen ausschließlich der Illustration der Demo-Inserate.
 */
export interface Photo {
  id: string;
  alt: string;
}

const p = (id: string, alt: string): Photo => ({ id, alt });

export function imageUrl(photo: Photo | string, width = 1600, height?: number): string {
  const id = typeof photo === 'string' ? photo : photo.id;
  const h = height ? `&h=${height}` : '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}${h}&q=72`;
}

export function imageSrcSet(photo: Photo, widths = [480, 800, 1200, 1600], ratio?: number): string {
  return widths
    .map((w) => `${imageUrl(photo, w, ratio ? Math.round(w / ratio) : undefined)} ${w}w`)
    .join(', ');
}

export const photos = {
  // Wohnräume
  wohnAltbauBlau: p('1502672260266-1c1ef2d93688', 'Wohnzimmer mit hohen Fenstern, Fischgrätparkett und blauem Sofa'),
  wohnHellBlau: p('1493809842364-78817add7ffb', 'Heller Wohnraum mit Sofa, Sideboard und großem Fenster'),
  wohnSofaHell: p('1484101403633-562f891dc89a', 'Helles Wohnzimmer mit hellblauem Sofa und Stehleuchte'),
  wohnMinimal: p('1513694203232-719a280e022f', 'Reduziert eingerichteter Wohnraum mit Kommode und Pflanze'),
  wohnAltbauAusblick: p('1522708323590-d24dbb6b0267', 'Wohn- und Essbereich mit Blick auf die gegenüberliegende Gründerzeitfassade'),
  wohnCognac: p('1554995207-c18c203602cb', 'Offener Wohnbereich mit Ledersofa und Essplatz'),
  wohnOffen: p('1560448204-e02f11c3d0e2', 'Lichtdurchfluteter Wohnraum mit Sitzgruppe und Essbereich'),
  wohnGlas: p('1567767292278-a4f21aa2d36e', 'Wohnzimmer mit Glastisch und großen Fensterflächen'),
  wohnGrau: p('1583847268964-b28dc8f51f92', 'Wohnzimmer mit grauem Sofa, Couchtisch und Pflanzen'),
  wohnGelb: p('1586023492125-27b2c045efd7', 'Wohnecke mit gelbem Sessel und Stehleuchte'),
  wohnKlassisch: p('1598928506311-c55ded91a20c', 'Klassischer Wohnraum mit Einbauregalen und Stuckdecke'),
  wohnWarm: p('1600210492486-724fe5c67fb0', 'Wohnzimmer mit Galeriewand und warmem Holzboden'),
  wohnModern: p('1600607687939-ce8a6c25118c', 'Moderner Wohnraum mit Holzwand und Fensterfront'),
  wohnBoho: p('1615529182904-14819c35db37', 'Wohnzimmer mit Rattanleuchten und Naturtönen'),
  wohnEssen: p('1617806118233-18e1de247200', 'Essbereich mit grünen Stühlen und Pflanzen'),
  wohnLoft: p('1618221195710-dd6b41faaea6', 'Großzügiger Wohnraum mit Sofa und Lederhockern'),
  wohnCreme: p('1631679706909-1844bbd07221', 'Wohnzimmer in Cremetönen mit runden Spiegeln'),
  wohnBogen: p('1600210491892-03d54c0aaf87', 'Wohnzimmer mit Rundbogenfenstern und Kamin'),
  wohnBild: p('1505691938895-1758d7feb511', 'Wohnzimmer mit Sofa, Kissen und Gemälde'),
  wohnGrauHolz: p('1600121848594-d8644e57abab', 'Wohnzimmer mit grauer Sofagarnitur und Holzboden'),
  dachWohnen: p('1591825729269-caeb344f6df2', 'Dachgeschoss-Wohnraum mit Holzbalken und Dachfenstern'),
  // Arbeits- und Kinderzimmer
  arbeitGruen: p('1600494603989-9650cf6ddd3d', 'Arbeitszimmer mit grüner Wand und Schreibtisch am Fenster'),
  arbeitDunkel: p('1593062096033-9a26b09da705', 'Arbeitsplatz mit Holzschreibtisch und Leuchte'),
  arbeitHell: p('1518455027359-f3f8164ba6bd', 'Heller Arbeitsplatz mit Bürostuhl'),
  // Küchen
  kuecheWeiss: p('1484154218962-a197022b5858', 'Weiße Küche mit Kochinsel und Pendelleuchten'),
  kuecheInsel: p('1507089947368-19c1da9775ae', 'Helle Küche mit Kochinsel und Barhockern'),
  kuecheAltbau: p('1556185781-a47769abb7ee', 'Altbauküche mit Fenster und Messerleiste'),
  kuecheZeile: p('1556911220-bff31c812dba', 'Küchenzeile mit Arbeitsplatte aus Stein'),
  kuecheLand: p('1556912173-3bb406ef7e77', 'Küche mit Glasvitrinen und Marmorarbeitsplatte'),
  kuecheDetail: p('1565538810643-b5bdb714032a', 'Küchendetail mit Messingarmatur'),
  kuecheOffen: p('1588854337221-4cf9fa96059c', 'Offene Küche mit weißen Fronten'),
  kuecheGrau: p('1600489000022-c2086d79f9d4', 'Küche mit grauen Fronten und offenen Regalen'),
  // Schlafzimmer
  schlafHell: p('1522771739844-6a9f6d5f14af', 'Helles Schlafzimmer mit Nachttischleuchte'),
  schlafOrange: p('1540518614846-7eded433c457', 'Schlafzimmer mit Doppelbett und Polsterbank'),
  schlafWeit: p('1560185893-a55cbc8c57e8', 'Großes Schlafzimmer mit Teppich und Fenstern'),
  schlafDunkel: p('1566665797739-1674de7a421a', 'Schlafzimmer mit dunkler Wandverkleidung'),
  schlafWeiss: p('1595526114035-0d45ed16cfbf', 'Weißes Schlafzimmer mit Sessel'),
  schlafKlassisch: p('1598928636135-d146006ff4be', 'Klassisches Schlafzimmer mit Kommode'),
  schlafPflanzen: p('1615874959474-d609969a20ed', 'Schlafzimmer mit Pflanzen und Wandbildern'),
  schlafModern: p('1616594039964-ae9021a400a0', 'Modernes Schlafzimmer mit Polsterbett'),
  schlafHolz: p('1617325247661-675ab4b64ae2', 'Schlafzimmer mit Holzbett und Leinenbettwäsche'),
  schlafHotel: p('1631049307264-da0ec9d70304', 'Schlafzimmer mit gepolstertem Kopfteil'),
  schlafRomantisch: p('1505693416388-ac5ce068fe85', 'Schlafzimmer mit Polsterbett und Bank'),
  // Bäder
  badWanne: p('1507652313519-d4e9174996dd', 'Badezimmer mit freistehender Wanne'),
  badHell: p('1552321554-5fefe8c9ef14', 'Helles Badezimmer mit Waschtisch und Fenster'),
  badDusche: p('1584622650111-993a426fbf0a', 'Badezimmer mit Glasdusche und Doppelwaschtisch'),
  badDunkel: p('1600566752355-35792bedcfea', 'Bad mit dunklen Fliesen und Badewanne'),
  badGrau: p('1604709177225-055f99402ea3', 'Badezimmer in Grau mit rundem Spiegel'),
  badWeiss: p('1620626011761-996317b8d101', 'Weißes Bad mit Wanne und Aufsatzbecken'),
  waschtisch: p('1595514535415-dae8580c416c', 'Waschtisch mit Holzunterschrank'),
  // Vorraum und Stauraum
  vorraumVase: p('1513161455079-7dc1de15ef3e', 'Vorraum mit Sideboard und Trockenblumen'),
  vorraumKunst: p('1558882224-dda166733046', 'Vorraum mit Wandbild und Sitzbank'),
  stauraum: p('1595428774223-ef52624120d2', 'Einbauschrank mit Regalfächern'),
  // Außen
  fassadeBalkone: p('1460317442991-0ec209397118', 'Wohnhausfassade mit Balkonen'),
  fassadeZiegel: p('1574362848149-11496d93a7c7', 'Wohnhaus mit Balkonen und Bäumen'),
  fassadeDunkel: p('1545324418-cc1a3fa10c00', 'Dunkle Neubaufassade mit Balkonen'),
  wohnanlage: p('1527030280862-64139fba04ca', 'Wohnanlage mit begrünten Terrassen'),
  hausGarten: p('1600585154340-be6161a56a0c', 'Modernes Haus mit Garten und Rasen'),
  hausWeiss: p('1523217582562-09d0def993a6', 'Weißes Wohnhaus mit Vorgarten'),
  hausModern: p('1600047509807-ba8f99d2cdde', 'Modernes Wohnhaus mit Holzfassade'),
  hausSchwarz: p('1600585154526-990dced4db0d', 'Wohnhaus mit dunkler Fassade am Abend'),
  // Wien
  wienSkyline: p('1516550893923-42d28e5677af', 'Blick über die Dächer Wiens mit dem Stephansdom in der Abenddämmerung'),
  wienDaecher: p('1519923041107-e4dc8d9193da', 'Wiener Dachlandschaft mit Kirchtürmen'),
  wienHofburg: p('1609856878074-cf31e21ccb6b', 'Fiaker vor der Hofburg in Wien'),
  wienBelvedere: p('1573599852326-2d4da0bbe613', 'Schloss Belvedere mit Gartenanlage'),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
