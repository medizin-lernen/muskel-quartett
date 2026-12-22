/* Wissen: Lernkarten und Tests ohne 3D-Modell (Plexus, Segmente, Gelenke, Bänder).
   Eigenständig: braucht nur das Element, in das gerendert wird. Fortschritt unter "muskelquartett-wissen-v1" (wird mit der Lernstand-Sicherung übertragen).
   Karten: q = Frage, a = kurze Antwort, g = Gruppe (Antworten einer Gruppe sind gleichartig und dienen als falsche Optionen),
   m = Eselsbrücke, k = Klinik/Hinweis, f = nur Karteikarte (zu lang für Auswahlfragen), x = automatisch erzeugte Umkehrfrage. */
(function(){
"use strict";
const DECKS=[
  {id:"plexus",name:"Plexus & Segmente",sub:"Nervengeflechte, Ausfälle, Kennmuskeln, Reflexe, Dermatome"},
  {id:"gelenke",name:"Gelenke & Bänder",sub:"Gelenkformen, Bänder, Knie, Schulter, Hüfte, Wirbelsäule"}
];
const RAW=[];
const C=(deck,g,q,a,o)=>RAW.push(Object.assign({deck,g,q,a},o||{}));

/* ===== Plexus & Segmente ===== */
const P="plexus";
// Aufbau
C(P,"Wurzeln","Aus welchen Rr. anteriores bildet sich der Plexus brachialis?","C5–Th1",{m:"Wurzeln C5–Th1, drei Trunci, sechs Divisiones, drei Fasciculi, Nerven.",k:"Vorfixiert (C4–Th1) bzw. postfixiert (C6–Th2) kommt vor."});
C(P,"Wurzeln","Aus welchen Rr. anteriores bildet sich der Plexus cervicalis?","C1–C4");
C(P,"Wurzeln","Aus welchen Rr. anteriores bildet sich der Plexus lumbalis?","Th12–L4",{k:"Häufig auch als L1–L4 angegeben, mit Beitrag aus Th12."});
C(P,"Wurzeln","Aus welchen Rr. anteriores bildet sich der Plexus sacralis?","L4–S4",{k:"Der Truncus lumbosacralis (L4, L5) verbindet beide Plexus."});
C(P,"Wurzeln","Welche Wurzeln bilden den N. phrenicus?","C3–C5",{m:"„C3, 4, 5 keeps the diaphragm alive“. C4 trägt den größten Anteil.",k:"Läsion: Zwerchfellhochstand, einseitig oft symptomarm."});
C(P,"Wurzeln","Welche Wurzeln bilden den N. axillaris?","C5–C6");
C(P,"Wurzeln","Welche Wurzeln bilden den N. femoralis?","L2–L4");
C(P,"Wurzeln","Welche Wurzeln bilden den N. obturatorius?","L2–L4");
C(P,"Wurzeln","Welche Wurzeln bilden den N. ischiadicus?","L4–S3");
C(P,"Wurzeln","Welche Wurzeln bilden den N. gluteus superior?","L4–S1");
C(P,"Wurzeln","Welche Wurzeln bilden den N. gluteus inferior?","L5–S2");
C(P,"Wurzeln","Welche Wurzeln bilden den N. pudendus?","S2–S4",{m:"S2, S3, S4: der Beckenboden und die Kontinenz hängen an diesen drei Segmenten.",k:"Pudendusblock: Spina ischiadica als Landmarke."});
C(P,"Aufbau","Wie heißt die Reihenfolge der Abschnitte des Plexus brachialis, von proximal nach distal?","Wurzeln → Trunci → Divisiones → Fasciculi → Nerven",{f:1,m:"„Real Texans Drink Cold Beer“: Roots, Trunks, Divisions, Cords, Branches."});
C(P,"Aufbau","Welche Trunci hat der Plexus brachialis und welche Wurzeln gehören dazu?","Superior C5–C6, Medius C7, Inferior C8–Th1",{f:1});
C(P,"Aufbau","Wo ziehen Plexus brachialis und A. subclavia durch den Hals?","Durch die Skalenuslücke (zwischen M. scalenus anterior und medius)",{f:1,k:"Die V. subclavia liegt davor. Skalenussyndrom bzw. Plexusanästhesie (interskalenär) beziehen sich auf diese Lücke."});
C(P,"Aufbau","Was gehört zur Pars supraclavicularis und was zur Pars infraclavicularis?","Supra: Wurzeln und Trunci. Infra: Fasciculi und ihre Äste.",{f:1});
C(P,"Faszikel","Aus welchem Faszikel entspringen N. musculocutaneus und die laterale Wurzel des N. medianus?","Fasciculus lateralis");
C(P,"Faszikel","Aus welchem Faszikel entspringen N. ulnaris und die mediale Wurzel des N. medianus?","Fasciculus medialis");
C(P,"Faszikel","Aus welchem Faszikel entspringen N. axillaris und N. radialis?","Fasciculus posterior");
C(P,"Faszikel","Aus welchem Faszikel entspringen N. thoracodorsalis und N. subscapularis?","Fasciculus posterior",{k:"Auch die Nn. subscapulares gehen vom hinteren Faszikel ab."});
C(P,"Muskelnerv","Wer innerviert den M. deltoideus?","N. axillaris");
C(P,"Muskelnerv","Wer innerviert die Beuger am Oberarm (M. biceps brachii, M. brachialis, M. coracobrachialis)?","N. musculocutaneus");
C(P,"Muskelnerv","Wer innerviert den M. triceps brachii?","N. radialis");
C(P,"Muskelnerv","Wer innerviert den M. serratus anterior?","N. thoracicus longus");
C(P,"Muskelnerv","Wer innerviert den M. latissimus dorsi?","N. thoracodorsalis");
C(P,"Muskelnerv","Wer innerviert die Mm. rhomboidei?","N. dorsalis scapulae");
C(P,"Muskelnerv","Wer innerviert M. supraspinatus und M. infraspinatus?","N. suprascapularis");
C(P,"Muskelnerv","Wer innerviert die Hypothenarmuskeln und die Mm. interossei?","N. ulnaris");
C(P,"Muskelnerv","Wer innerviert den M. quadriceps femoris?","N. femoralis");
C(P,"Muskelnerv","Wer innerviert die Adduktoren des Oberschenkels (überwiegend)?","N. obturatorius");
C(P,"Muskelnerv","Wer innerviert M. gluteus medius, M. gluteus minimus und M. tensor fasciae latae?","N. gluteus superior");
C(P,"Muskelnerv","Wer innerviert den M. gluteus maximus?","N. gluteus inferior");
C(P,"Muskelnerv","Wer innerviert M. gastrocnemius, M. soleus und M. tibialis posterior?","N. tibialis");
C(P,"Muskelnerv","Wer innerviert den M. tibialis anterior?","N. fibularis profundus");
C(P,"Muskelnerv","Wer innerviert M. fibularis longus und brevis?","N. fibularis superficialis");
C(P,"Muskelnerv","Über welchen Nerv läuft der Patellarsehnenreflex?","N. femoralis");
// Ausfälle
C(P,"Ausfallbild","Welches Bild passt zur Läsion des N. radialis (z. B. am Oberarmschaft)?","Fallhand",{x:["Nerv zum Bild","Welcher Nerv ist bei einer Fallhand betroffen?","N. radialis"],m:"Radialis = Rad abgefallen, Hand hängt.",k:"Typisch: Humerusschaftfraktur oder Druck am Oberarm („Parkbanklähmung“)."});
C(P,"Ausfallbild","Welches Bild passt zur proximalen Läsion des N. medianus?","Schwurhand",{x:["Nerv zum Bild","Welcher Nerv ist bei einer Schwurhand betroffen?","N. medianus"],k:"Beim Faustschluss bleiben Daumen, Zeige- und Mittelfinger gestreckt. Bei distaler Läsion (Karpaltunnel) steht die Daumenballenatrophie („Affenhand“) im Vordergrund."});
C(P,"Ausfallbild","Welches Bild passt zur Läsion des N. ulnaris?","Krallenhand",{x:["Nerv zum Bild","Welcher Nerv ist bei einer Krallenhand (Ring- und Kleinfinger) betroffen?","N. ulnaris"],k:"Bei der Läsion in der Ulnarisrinne (Epicondylus medialis) oder am Guyon-Kanal. Ein reiner Guyon-Kanal-Befall zeigt meist keine ausgeprägte Krallenstellung."});
C(P,"Ausfallbild","Welches Bild passt zur Läsion des N. thoracicus longus?","Scapula alata",{x:["Nerv zum Bild","Welcher Nerv ist bei einer Scapula alata betroffen?","N. thoracicus longus"],k:"Ausfall des M. serratus anterior: Die Skapula steht flügelartig ab. Gefährdet bei Axilladissektion."});
C(P,"Ausfallbild","Welches Bild passt zur Läsion des N. fibularis communis?","Fallfuß mit Steppergang",{x:["Nerv zum Bild","Welcher Nerv ist bei einem Fallfuß mit Steppergang betroffen?","N. fibularis communis"],k:"Typisch: Druck am Fibulaköpfchen (Gips, Lagerung, Überkreuzen der Beine)."});
C(P,"Ausfallbild","Welches Bild passt zum Ausfall des N. gluteus superior?","Trendelenburg-Zeichen",{x:["Nerv zum Bild","Welcher Nerv ist bei einem positiven Trendelenburg-Zeichen betroffen?","N. gluteus superior"],k:"Beim Einbeinstand sinkt das Becken zur Spielbeinseite ab, weil die Abduktoren (Mm. glutei medius und minimus) ausfallen."});
C(P,"Plexuslähmung","Welche Plexuslähmung betrifft C5–C6 (obere Plexusparese)?","Erb-Duchenne-Lähmung",{x:["Plexuslähmung","Welche Plexusparese betrifft die unteren Wurzeln C8–Th1?","Klumpke-Lähmung"],m:"Erb oben, Klumpke unten.",k:"Erb: Arm hängt innenrotiert („Kellnerhand“). Klumpke: Krallenhand, oft mit Horner-Syndrom."});
C(P,"Gefährdeter Nerv","Welcher Nerv ist bei der Fraktur des Collum chirurgicum humeri oder der Schulterluxation gefährdet?","N. axillaris",{k:"Hautareal über dem M. deltoideus („Regimentsabzeichen“) kann taub sein."});
C(P,"Gefährdeter Nerv","Welcher Nerv ist bei der Humerusschaftfraktur gefährdet?","N. radialis",{k:"Er läuft im Sulcus nervi radialis um die Humerusrückseite."});
C(P,"Gefährdeter Nerv","Welcher Nerv ist im Karpaltunnel eingeengt?","N. medianus",{k:"Nachts Kribbeln, Daumenballenschwäche. Das Retinaculum flexorum bildet das Dach."});
C(P,"Gefährdeter Nerv","Welcher Nerv wird beim „Musikantenknochen“ (Anstoßen am Epicondylus medialis) getroffen?","N. ulnaris");
C(P,"Gefährdeter Nerv","Welcher Nerv ist bei Druck oder Fraktur am Fibulaköpfchen gefährdet?","N. fibularis communis");
C(P,"Gefährdeter Nerv","Welcher Nerv wird bei der Meralgia paraesthetica unter dem Leistenband eingeengt?","N. cutaneus femoris lateralis",{k:"Brennen und Taubheit an der Oberschenkelaußenseite, rein sensibel."});
// Plexus cervicalis
C(P,"Hals","Wo treten die sensiblen Äste des Plexus cervicalis aus (Punctum nervosum, Erb-Punkt)?","Am Hinterrand des M. sternocleidomastoideus",{f:1,k:"Landmarke für die oberflächliche Halsplexusanästhesie."});
C(P,"Hals","Welche vier Hautäste hat der Plexus cervicalis?","N. occipitalis minor, N. auricularis magnus, N. transversus colli, Nn. supraclaviculares",{f:1});
C(P,"Hals","Wie verläuft der N. phrenicus am Hals und im Thorax?","Auf dem M. scalenus anterior nach kaudal, dann zwischen Pleura mediastinalis und Perikard zum Zwerchfell",{f:1,k:"Er versorgt das Zwerchfell motorisch und das Perikard sowie Teile der Pleura sensibel."});
C(P,"Hals","Was versorgt die Ansa cervicalis?","Die infrahyalen Muskeln (Mm. infrahyoidei)",{f:1});
C(P,"Plexus lumbalis","Welche sechs Nerven gehen aus dem Plexus lumbalis hervor?","N. iliohypogastricus, N. ilioinguinalis, N. genitofemoralis, N. cutaneus femoris lateralis, N. femoralis, N. obturatorius",{f:1});
C(P,"Plexus lumbalis","Welche zwei Äste teilt sich der N. ischiadicus meist in der Kniekehle?","N. tibialis und N. fibularis communis",{f:1,k:"Die Teilung kann auch höher liegen. Der Nerv verlässt das Becken durch das Foramen infrapiriforme."});
// Kennmuskeln, Reflexe, Dermatome
C(P,"Kennmuskel","Welcher Muskel ist der Kennmuskel für C5?","M. deltoideus",{x:["Segment","M. deltoideus ist Kennmuskel für welches Segment?","C5"],k:"Quellen nennen teils mehrere Kennmuskeln pro Segment. Hier steht der in Lehrbüchern am häufigsten genannte."});
C(P,"Kennmuskel","Welcher Muskel ist der Kennmuskel für C6?","M. biceps brachii",{x:["Segment","M. biceps brachii ist Kennmuskel für welches Segment?","C6"],k:"Manche Quellen ordnen den Bizeps C5–C6 zu."});
C(P,"Kennmuskel","Welcher Muskel ist der Kennmuskel für C7?","M. triceps brachii",{x:["Segment","M. triceps brachii ist Kennmuskel für welches Segment?","C7"]});
C(P,"Kennmuskel","Welcher Muskel ist der Kennmuskel für L5?","M. extensor hallucis longus",{x:["Segment","M. extensor hallucis longus ist Kennmuskel für welches Segment?","L5"],k:"Auch der M. tibialis anterior wird oft für L5 genannt (je nach Quelle L4–L5)."});
C(P,"Kennmuskel","Welcher Muskel ist der Kennmuskel für S1?","M. triceps surae",{x:["Segment","M. triceps surae ist Kennmuskel für welches Segment?","S1"],k:"Prüfung: Zehenspitzenstand."});
C(P,"Reflex","In welchem Segment liegt der Bizepssehnenreflex?","C5–C6");
C(P,"Reflex","In welchem Segment liegt der Trizepssehnenreflex?","C7–C8");
C(P,"Reflex","In welchem Segment liegt der Patellarsehnenreflex?","L4 (je nach Quelle L2–L4)",{k:"Die Segmentangaben der Reflexe weichen zwischen Lehrbüchern ab. Gelernt wird meist L3/L4."});
C(P,"Reflex","In welchem Segment liegt der Achillessehnenreflex?","S1 (je nach Quelle S1–S2)",{k:"Quellen nennen auch L5–S2. Ausfall deutet klassisch auf eine S1-Läsion."});
C(P,"Reflex","In welchem Segment liegt der Tibialis-posterior-Reflex?","L5");
C(P,"Dermatom","Welches Segment versorgt die Haut am Daumen?","C6",{m:"Daumen C6, Mittelfinger C7, Kleinfinger C8: „6 – 7 – 8“ von radial nach ulnar.",k:"Dermatome überlappen und schwanken individuell. Die Kennzonen sind Orientierungspunkte."});
C(P,"Dermatom","Welches Segment versorgt die Haut am Mittelfinger?","C7");
C(P,"Dermatom","Welches Segment versorgt die Haut am Kleinfinger?","C8");
C(P,"Dermatom","Welches Segment versorgt die Haut auf Höhe der Mamillen?","Th4");
C(P,"Dermatom","Welches Segment versorgt die Haut auf Höhe des Bauchnabels?","Th10");
C(P,"Dermatom","Welches Segment versorgt die Haut der Leistenregion?","L1");
C(P,"Dermatom","Welches Segment versorgt Fußrücken und Großzehe?","L5");
C(P,"Dermatom","Welches Segment versorgt den lateralen Fußrand und die Kleinzehe?","S1");
C(P,"Dermatom","Welches Segment versorgt die Haut an der Schulterhöhe?","C4");
C(P,"Dermatom","Welche Segmente versorgen die Reithosenregion (Anogenitalbereich)?","S3–S5",{k:"Sensibilitätsausfall dort plus Blasen- und Mastdarmstörung = Cauda-equina-Syndrom, ein Notfall.",f:1});

/* ===== Gelenke & Bänder ===== */
const G="gelenke";
C(G,"Gelenkform","Welche Gelenkform hat das Schultergelenk?","Kugelgelenk",{k:"Freies Kugelgelenk mit drei Achsen, flache Pfanne, deshalb sehr beweglich und luxationsanfällig."});
C(G,"Gelenkform","Welche Gelenkform hat das Hüftgelenk?","Nussgelenk (eingeschränktes Kugelgelenk)",{k:"Die Pfanne umgreift mehr als die Hälfte des Kopfes, daher stabiler und weniger beweglich als die Schulter."});
C(G,"Gelenkform","Welche Gelenkform hat das Humeroulnargelenk?","Scharniergelenk");
C(G,"Gelenkform","Welche Gelenkform hat das proximale Radioulnargelenk?","Zapfengelenk (Radgelenk)");
C(G,"Gelenkform","Welche Gelenkform hat die Art. atlantoaxialis mediana (Dens)?","Zapfengelenk (Radgelenk)");
C(G,"Gelenkform","Welche Gelenkform hat das Daumensattelgelenk (Karpometakarpalgelenk I)?","Sattelgelenk");
C(G,"Gelenkform","Welche Gelenkform hat das Radiokarpalgelenk?","Eigelenk");
C(G,"Gelenkform","Welche Gelenkform hat das Kniegelenk?","Drehscharniergelenk (bikondylär)");
C(G,"Gelenkform","Welche Gelenkform hat das Sprunggelenk (Art. talocruralis)?","Scharniergelenk");
C(G,"Gelenkform","Welche Gelenkform hat das Iliosakralgelenk?","Straffes Gelenk (Amphiarthrose)");
C(G,"Band","Welches Band gilt als das stärkste Band des Körpers und verhindert die Überstreckung der Hüfte?","Lig. iliofemorale",{k:"Das Y-förmige Band spannt sich zwischen Spina iliaca anterior inferior und Linea intertrochanterica. Es ermöglicht das aufrechte Stehen ohne große Muskelkraft."});
C(G,"Band","Welches Hüftband verläuft an der Rückseite der Gelenkkapsel?","Lig. ischiofemorale");
C(G,"Band","Welches Band verhindert die vordere Schublade des Knies (Tibia gleitet nach ventral)?","Lig. cruciatum anterius",{m:"VKB = Verhindert Kippen nach Vorne.",k:"Test: Lachman-Test (20–30° Beugung), vorderer Schubladentest, Pivot-Shift."});
C(G,"Band","Welches Band verhindert die hintere Schublade des Knies?","Lig. cruciatum posterius",{k:"Verletzung oft durch Sturz aufs gebeugte Knie (Armaturenbrett-Trauma)."});
C(G,"Band","Welches Seitenband des Knies ist mit dem Meniscus medialis verwachsen?","Lig. collaterale tibiale",{k:"Deshalb wird der Innenmeniskus bei Innenbandverletzungen häufiger mitverletzt als der bewegliche Außenmeniskus."});
C(G,"Band","Welches Band des oberen Sprunggelenks reißt beim Supinationstrauma am häufigsten?","Lig. talofibulare anterius",{k:"Es folgen Lig. calcaneofibulare und Lig. talofibulare posterius. Das mediale Lig. deltoideum ist sehr kräftig und reißt selten isoliert."});
C(G,"Band","Welches Band stabilisiert das Schlüsselbein am Rabenschnabelfortsatz (Lig. trapezoideum + Lig. conoideum)?","Lig. coracoclaviculare",{k:"Akromioklavikulargelenk-Sprengung (Tossy): Bei Zerreißen springt das Schlüsselbein nach oben („Klaviertastenphänomen“)."});
C(G,"Band","Welches Band hält den Radiuskopf im Ellenbogen am Ulna fest?","Lig. anulare radii",{k:"Kinder unter etwa sechs Jahren: Zug am gestreckten Arm kann den Radiuskopf aus dem Band gleiten lassen (Pronatio dolorosa, Chassaignac)."});
C(G,"Band","Welches Band hält den Dens axis am vorderen Atlasbogen?","Lig. transversum atlantis");
C(G,"Band","Welches Band wird bei der Lumbalpunktion in der Mittellinie zuletzt vor dem Epiduralraum durchstochen?","Lig. flavum",{m:"„Gelbes Band“, elastisch. Reihenfolge: Haut, Subkutis, Lig. supraspinale, Lig. interspinale, Lig. flavum.",k:"Typisch spürbar als Widerstand mit anschließendem „Loss of resistance“."});
C(G,"Band","Welches Band verläuft an der Rückfläche der Wirbelkörper (Vorderwand des Wirbelkanals) und ist seitlich schwächer?","Lig. longitudinale posterius",{k:"Das hintere Längsband ist zur Seite hin schwächer. Deshalb prolabieren Bandscheiben meist posterolateral."});
C(G,"Meniskus","Welcher Meniskus ist annähernd kreisförmig (O-förmig)?","Meniscus lateralis",{k:"Der Meniscus medialis ist C-förmig und weniger beweglich."});
C(G,"Meniskus","Welcher Meniskus ist mit dem Innenband verwachsen und dadurch häufiger verletzt?","Meniscus medialis");
C(G,"Knietest","Welche Struktur prüft der Lachman-Test?","Vorderes Kreuzband");
C(G,"Knietest","Welche Struktur prüft der hintere Schubladentest?","Hinteres Kreuzband");
C(G,"Knietest","Welche Struktur prüft der Valgusstress bei 30° Beugung?","Innenband (Lig. collaterale tibiale)");
C(G,"Knietest","Welche Struktur prüft der Varusstress bei 30° Beugung?","Außenband (Lig. collaterale fibulare)");
C(G,"Knietest","Welche Struktur prüft der McMurray-Test?","Meniskus");
C(G,"Rotatorenmanschette","Welcher Muskel der Rotatorenmanschette ist am häufigsten von Rissen betroffen?","M. supraspinatus",{k:"Er läuft unter dem Akromion durch den subakromialen Raum (Impingement)."});
C(G,"Rotatorenmanschette","Welcher Muskel der Rotatorenmanschette ist der Innenrotator?","M. subscapularis",{k:"Er liegt an der Vorderfläche der Skapula. Der Nerv: Nn. subscapulares."});
C(G,"Rotatorenmanschette","Welcher Muskel der Rotatorenmanschette leitet die Abduktion (erste Grade) ein?","M. supraspinatus");
C(G,"Rotatorenmanschette","Welcher Muskel der Rotatorenmanschette wird vom N. axillaris innerviert?","M. teres minor");
C(G,"Rotatorenmanschette","Welcher Muskel der Rotatorenmanschette liegt in der Fossa infraspinata?","M. infraspinatus",{m:"SITS: Supraspinatus, Infraspinatus, Teres minor, Subscapularis."});
C(G,"Gelenkgefäß","Welches Gefäß verläuft im Lig. capitis femoris zum Hüftkopf?","R. acetabularis (A. obturatoria)",{k:"Beim Erwachsenen versorgt es den Hüftkopf nur wenig. Die Hauptversorgung kommt aus der A. circumflexa femoris medialis."});
C(G,"Gelenkgefäß","Welche Arterie versorgt den Hüftkopf hauptsächlich (Gefahr bei Schenkelhalsfraktur)?","A. circumflexa femoris medialis",{k:"Bei medialen Schenkelhalsfrakturen droht die Hüftkopfnekrose."});
C(G,"Gelenkgefäß","Welche Arterie versorgt das Kahnbein (Os scaphoideum) hauptsächlich?","A. radialis (R. carpalis dorsalis)",{k:"Das Gefäß tritt distal ein und versorgt den proximalen Pol retrograd. Bei Kahnbeinfraktur droht die Nekrose des proximalen Fragments."});
C(G,"Wirbelhöhe","In welcher Höhe endet das Rückenmark (Conus medullaris) beim Erwachsenen?","L1–L2");
C(G,"Wirbelhöhe","In welcher Höhe punktiert man für die Lumbalpunktion?","L3/L4 oder L4/L5",{k:"Unterhalb des Conus medullaris. Die Tuffier-Linie (Verbindung der Beckenkämme) trifft etwa L4."});
C(G,"Wirbelhöhe","Auf welcher Höhe schneidet die Tuffier-Linie (Verbindung der Beckenkämme) die Wirbelsäule?","L4");
C(G,"Wirbelhöhe","In welcher Höhe endet der Duralsack beim Erwachsenen?","S2");
C(G,"Prolaps","Welche Wurzel ist beim typischen Bandscheibenvorfall L4/L5 betroffen?","L5",{m:"Posterolateral: Es trifft die Wurzel, die dort vorbeizieht (die untere), nicht die, die gerade austritt.",k:"Bei mediolateralem Prolaps. Weiter lateral (intraforaminal) wird dagegen die austretende Wurzel getroffen."});
C(G,"Prolaps","Welche Wurzel ist beim typischen Bandscheibenvorfall L5/S1 betroffen?","S1");
C(G,"Prolaps","Welche Wurzel ist beim typischen Bandscheibenvorfall L3/L4 betroffen?","L4");
C(G,"Kiefergelenk","Welcher Muskel zieht den Gelenkkopf mit dem Discus nach vorn und öffnet den Mund?","M. pterygoideus lateralis",{f:1,k:"Bei Luxation springt der Kopf vor das Tuberculum articulare, der Mund bleibt offen."});
C(G,"Gelenkfrage","Was bedeutet die Neutral-Null-Methode?","Bewegungsausmaß wird von der Nullstellung aus in Grad gemessen und in Dreierschreibweise notiert",{f:1,k:"Beispiel: Ellenbogen Streckung/Beugung 0-0-140 heißt: volle Streckung bei 0°, Beugung bis etwa 140°. Richtwerte schwanken zwischen Quellen."});

// ---- Karten bauen ----
const h=s=>{ let x=5381; for(let i=0;i<s.length;i++) x=((x<<5)+x+s.charCodeAt(i))|0; return (x>>>0).toString(36); };
const CARDS=[];
RAW.forEach(r=>{
  const mk=(deck,g,q,a,o)=>CARDS.push(Object.assign({id:deck[0]+h(deck+q),deck,g,q,a},o||{}));
  mk(r.deck,r.g,r.q,r.a,{m:r.m,k:r.k,f:r.f});
  if(r.x) mk(r.deck,r.x[0],r.x[1],r.x[2],{k:r.k});
});
const BYID={}; CARDS.forEach(c=>BYID[c.id]=c);
const poolOf=c=>[...new Set(CARDS.filter(o=>o.g===c.g&&o.deck===c.deck&&!o.f&&o.a!==c.a).map(o=>o.a))];
CARDS.forEach(c=>{ if(!c.f&&poolOf(c).length<2) c.f=1; });   // zu wenige gleichartige Antworten: nur Karteikarte
const MCABLE=CARDS.filter(c=>!c.f);

// ---- Zustand ----
const KEY="muskelquartett-wissen-v1";
let W={box:{},seen:{},decks:DECKS.map(d=>d.id),best:{}};
try{ const r=localStorage.getItem(KEY); if(r) W=Object.assign(W,JSON.parse(r)); }catch(e){}
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(W)); }catch(e){} };
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=rnd(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const active=(onlyMc)=>(onlyMc?MCABLE:CARDS).filter(c=>W.decks.includes(c.deck));
const box=c=>W.box[c.id]||0;
const rate=(c,ok)=>{ W.box[c.id]=ok?Math.min(5,box(c)+1):0; W.seen[c.id]=Date.now(); save(); };
// niedrige Stufen werden häufiger gezogen
function pick(pool,n,exclude){
  const items=pool.filter(c=>!(exclude&&exclude.has(c.id)));
  const out=[], left=items.slice();
  while(out.length<n&&left.length){
    const ws=left.map(c=>[6,4,3,2,1.2,.8][box(c)]), tot=ws.reduce((a,b)=>a+b,0);
    let r=Math.random()*tot, i=0; while(i<left.length-1&&(r-=ws[i])>0) i++;
    out.push(left.splice(i,1)[0]);
  }
  return out;
}
function options(c){ return shuffle([c.a,...shuffle(poolOf(c)).slice(0,3)]); }

// ---- Oberfläche ----
let root=null, st={mode:"home"}, timer=null;
const stop=()=>{ if(timer){ clearInterval(timer); timer=null; } };
const mastered=()=>CARDS.filter(c=>box(c)>=3).length;
function go(mode,extra){ stop(); st=Object.assign({mode},extra||{}); draw(); }

function draw(){
  if(!root||!document.body.contains(root)){ stop(); return; }
  ({home,cards:cardsV,test:testV,blitz:drawBlitz,exam:drawExam,sheet:sheetV,end})[st.mode]();
}
function home(){
  const act=active(), mc=active(true), m=act.filter(c=>box(c)>=3).length, weak=act.filter(c=>W.seen[c.id]&&box(c)<3).length;
  root.innerHTML=`<div class="card ws">
    <div><p class="label">Wissen</p><p class="sub">Karteikarten und Tests ohne 3D-Modell: Nervengeflechte, Segmente, Gelenke und Bänder. Kurz, mit Eselsbrücken und klinischem Bezug.</p></div>
    <div><p class="label">Themen</p><div class="chips" id="wsDecks">${DECKS.map(d=>`<button class="chip" data-d="${d.id}" aria-pressed="${W.decks.includes(d.id)}" title="${esc(d.sub)}">${esc(d.name)}</button>`).join("")}</div></div>
    <p class="wsmeter"><b>${m}</b> von ${act.length} Karten sicher gekonnt${weak?` · <b>${weak}</b> zum Wiederholen`:""}</p>
    <div class="wsgrid">
      <button class="wstile" data-m="cards"><b>Karteikarten</b><span>Aufdecken und selbst bewerten. Schwache Karten kommen öfter.</span></button>
      <button class="wstile" data-m="test"><b>Schnelltest</b><span>10 Fragen, Auswahl, sofort mit Erklärung.</span></button>
      <button class="wstile" data-m="blitz"><b>Blitz, 60 Sekunden</b><span>Stimmt das? So viele wie möglich.</span></button>
      <button class="wstile" data-m="exam"><b>Testat</b><span>20 Fragen gegen die Uhr, Auswertung nach Themen.</span></button>
      <button class="wstile" data-m="sheet"><b>Spickzettel</b><span>Alles auf einen Blick, mit Suche. Zum Durchlesen.</span></button>
      ${weak?`<button class="wstile hot" data-m="weak"><b>Schwächen</b><span>Nur Karten, die zuletzt falsch waren.</span></button>`:""}
    </div>
    ${mc.length<4?`<p class="sub">Wähle mindestens ein Thema.</p>`:""}
    <p class="sub wsfoot">Segment- und Reflexangaben schwanken je nach Lehrbuch. Im Zweifel gilt dein Skript. <button class="linkbtn" id="wsReset">Wissen-Fortschritt zurücksetzen</button></p>
  </div>`;
  root.querySelectorAll("#wsDecks .chip").forEach(b=>b.onclick=()=>{ const d=b.dataset.d, s=new Set(W.decks); s.has(d)?s.delete(d):s.add(d); if(!s.size) s.add(d); W.decks=[...s]; save(); home(); });
  root.querySelectorAll(".wstile").forEach(b=>b.onclick=()=>{
    const mode=b.dataset.m;
    if(mode==="sheet") return go("sheet");
    if(mode==="weak"){ const q=pick(act.filter(c=>W.seen[c.id]&&box(c)<3),12); return go("cards",{queue:q,i:0,open:false,res:[]}); }
    if(!act.length) return;
    if(mode==="cards") return go("cards",{queue:pick(act,12),i:0,open:false,res:[]});
    if(mode==="test"){ const q=pick(mc,10); return go("test",{queue:q,i:0,sel:null,res:[],opts:q[0]&&options(q[0])}); }
    if(mode==="blitz") return startBlitz(mc);
    if(mode==="exam"){ const q=pick(mc,20); return startExam(q); }
  });
  let armed=false; $1("#wsReset").onclick=e=>{ if(!armed){ armed=true; e.target.textContent="Wirklich? Nochmal tippen"; return; } W.box={}; W.seen={}; W.best={}; save(); home(); };
}
function $1(s){ return root.querySelector(s); }
function head(title,sub){ return `<div class="wshead"><button class="linkbtn" id="wsBack">‹ Übersicht</button><span class="label">${esc(title)}</span><span class="progress">${sub||""}</span></div>`; }
function back(){ const b=$1("#wsBack"); if(b) b.onclick=()=>go("home"); }
function explain(c){ return `${c.m?`<p class="wsm"><b>Eselsbrücke</b> ${esc(c.m)}</p>`:""}${c.k?`<p class="wsk"><b>Klinik / Hinweis</b> ${esc(c.k)}</p>`:""}`; }

function cardsV(){
  const c=st.queue[st.i];
  if(!c) return end();
  root.innerHTML=`<div class="card ws">${head("Karteikarten",`${st.i+1}/${st.queue.length}`)}
    <span class="tag t-find">${esc(c.g)}</span>
    <h2 class="wsq">${esc(c.q)}</h2>
    ${st.open?`<div class="wsans">${esc(c.a)}</div>${explain(c)}
      <div class="row wsrate"><button class="btn ghost" data-r="0">Nicht gewusst</button><button class="btn ghost" data-r="1">Unsicher</button><button class="btn" data-r="2">Gewusst</button></div>`
    :`<p class="sub">Sag die Antwort laut oder denk sie dir, dann aufdecken.</p><div class="row"><button class="btn" id="wsFlip">Aufdecken</button></div>`}
  </div>`;
  back();
  if($1("#wsFlip")) $1("#wsFlip").onclick=()=>{ st.open=true; draw(); };
  root.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{ const r=+b.dataset.r; if(r===0) rate(c,false); else if(r===2) rate(c,true); else { W.seen[c.id]=Date.now(); save(); }
    st.res.push([c,r===2]); if(r===0&&!st.again?.has(c.id)){ (st.again=st.again||new Set()).add(c.id); st.queue.push(c); }
    st.i++; st.open=false; draw(); });
}
function testV(){
  const c=st.queue[st.i];
  if(!c) return end();
  const done=st.sel!==null, ok=done&&st.opts[st.sel]===c.a;
  root.innerHTML=`<div class="card ws">${head("Schnelltest",`${st.i+1}/${st.queue.length}`)}
    <span class="tag t-find">${esc(c.g)}</span><h2 class="wsq">${esc(c.q)}</h2>
    <div class="opts" role="group">${st.opts.map((o,i)=>`<button class="opt ${done?(o===c.a?"right":i===st.sel?"wrong":""):""}" data-i="${i}" ${done?"disabled":""}><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>
    ${done?`<div class="feedback"><p class="verdict ${ok?"ok":"no"}">${ok?"Richtig.":"Nicht ganz. Richtig ist: "+esc(c.a)}</p>${explain(c)}<button class="btn" id="wsNext">${st.i+1<st.queue.length?"Weiter":"Ergebnis"}</button></div>`:""}
  </div>`;
  back();
  root.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ if(st.sel!==null) return; st.sel=+b.dataset.i; const k=st.opts[st.sel]===c.a; rate(c,k); st.res.push([c,k]); draw(); });
  if($1("#wsNext")){ $1("#wsNext").onclick=()=>{ st.i++; st.sel=null; const n=st.queue[st.i]; if(n) st.opts=options(n); draw(); }; $1("#wsNext").scrollIntoView({block:"nearest",behavior:"smooth"}); }
}
function startBlitz(pool){
  if(pool.length<4) return;
  st={mode:"blitz",left:60,score:0,combo:0,maxc:0,res:[],pool,cur:null,exclude:new Set(),t0:Date.now()};
  nextBlitz(); drawBlitz();
  timer=setInterval(()=>{ if(!root||!document.body.contains(root)){ stop(); return; } st.left=Math.max(0,60-(Date.now()-st.t0)/1000);
    const b=$1("#wsTime"); if(b) b.style.width=(st.left/60*100)+"%"; const n=$1("#wsSec"); if(n) n.textContent=Math.ceil(st.left);
    if(st.left<=0){ stop(); finishBlitz(); } },100);
}
function nextBlitz(){
  if(st.exclude.size>=st.pool.length-1) st.exclude.clear();
  const c=pick(st.pool,1,st.exclude)[0]; st.exclude.add(c.id);
  const truth=Math.random()<.5, shown=truth?c.a:shuffle(poolOf(c))[0];
  st.cur={c,truth,shown};
}
function drawBlitz(){
  const {c,shown}=st.cur;
  root.innerHTML=`<div class="card ws wsblitz">${head("Blitz",`<b id="wsSec">${Math.ceil(st.left)}</b> s · ${st.score} Punkte`)}
    <div class="wsbar"><i id="wsTime" style="width:${st.left/60*100}%"></i></div>
    <span class="tag t-find">${esc(c.g)}</span><h2 class="wsq">${esc(c.q)}</h2>
    <div class="wsans wsprop">${esc(shown)}</div>
    <div class="row wsyn"><button class="btn ghost" data-v="0">Stimmt nicht</button><button class="btn" data-v="1">Stimmt</button></div>
    <p class="sub">${st.combo>=3?`Serie: ${st.combo}`:"Je schneller, desto mehr Fragen."}</p></div>`;
  back();
  root.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{ const said=b.dataset.v==="1", ok=said===st.cur.truth; rate(st.cur.c,ok);
    st.res.push([st.cur.c,ok,st.cur.shown]); if(ok){ st.score++; st.combo++; st.maxc=Math.max(st.maxc,st.combo); } else { st.combo=0; st.score=Math.max(0,st.score-1); }
    nextBlitz(); drawBlitz(); });
}
function finishBlitz(){
  const good=st.res.filter(r=>r[1]).length; const prev=W.best.blitz||0; if(st.score>prev){ W.best.blitz=st.score; save(); }
  st.summary={title:"Blitz beendet",big:st.score,sub:`${good} von ${st.res.length} richtig · längste Serie ${st.maxc} · Rekord ${Math.max(prev,st.score)}`}; end();
}
function startExam(q){
  st={mode:"exam",queue:q,i:0,ans:[],opts:q[0]&&options(q[0]),limit:q.length*30,t0:Date.now(),left:q.length*30};
  drawExam();
  timer=setInterval(()=>{ if(!root||!document.body.contains(root)){ stop(); return; } st.left=Math.max(0,st.limit-(Date.now()-st.t0)/1000);
    const n=$1("#wsClock"); if(n) n.textContent=fmt(st.left); if(st.left<=0){ stop(); finishExam(); } },250);
}
const fmt=s=>{ s=Math.ceil(s); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); };
function drawExam(){
  const c=st.queue[st.i];
  root.innerHTML=`<div class="card ws">${head("Testat",`Frage ${st.i+1}/${st.queue.length} · <b id="wsClock">${fmt(st.left)}</b>`)}
    <span class="tag t-find">${esc(c.g)}</span><h2 class="wsq">${esc(c.q)}</h2>
    <div class="opts">${st.opts.map((o,i)=>`<button class="opt" data-i="${i}"><kbd>${i+1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>
    <p class="sub">Wie im Testat: Antworten erst am Ende ausgewertet.</p></div>`;
  back();
  root.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ st.ans[st.i]=st.opts[+b.dataset.i]; st.i++; if(st.i>=st.queue.length){ stop(); finishExam(); } else { st.opts=options(st.queue[st.i]); drawExam(); } });
}
function finishExam(){
  const res=st.queue.map((c,i)=>[c,st.ans[i]===c.a,st.ans[i]]); res.forEach(r=>{ if(r[2]!==undefined) rate(r[0],r[1]); });
  const good=res.filter(r=>r[1]).length;
  const groups={}; res.forEach(([c,ok])=>{ (groups[c.g]=groups[c.g]||[0,0])[1]++; if(ok) groups[c.g][0]++; });
  st.res=res; st.summary={title:"Testat ausgewertet",big:Math.round(good/res.length*100)+" %",sub:`${good} von ${res.length} richtig`,groups};
  end();
}
function end(){
  stop(); st.mode="end";
  const sm=st.summary||{title:"Geschafft",big:"",sub:""};
  if(!st.summary){ const ok=(st.res||[]).filter(r=>r[1]).length; sm.big=ok+"/"+(st.res||[]).length; sm.sub="richtig oder gewusst"; }
  const wrong=(st.res||[]).filter(r=>!r[1]);
  const uniq=[...new Map(wrong.map(r=>[r[0].id,r])).values()];
  root.innerHTML=`<div class="card ws">${head(sm.title,"")}
    <div class="wsres"><b class="big">${esc(sm.big)}</b><span>${esc(sm.sub)}</span></div>
    ${sm.groups?`<div class="wsgroups">${Object.entries(sm.groups).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([g,[o,n]])=>`<div class="wsgrow"><span>${esc(g)}</span><i style="--p:${o/n*100}%"></i><b>${o}/${n}</b></div>`).join("")}</div>`:""}
    ${uniq.length?`<p class="label">Nochmal ansehen (${uniq.length})</p><ul class="wslist">${uniq.map(([c,,mine])=>`<li><b>${esc(c.q)}</b><br>Richtig: ${esc(c.a)}${mine&&mine!==c.a&&st.mode==="exam"?`<br><span class="wsmine">Deine Antwort: ${esc(mine)}</span>`:""}${c.m?`<br><span class="wsmine">${esc(c.m)}</span>`:""}</li>`).join("")}</ul>`:`<p class="sub">Keine Fehler. Stark.</p>`}
    <div class="row">${uniq.length?`<button class="btn" id="wsRetry">Fehler wiederholen</button>`:""}<button class="btn ghost" id="wsHome">Übersicht</button></div></div>`;
  back();
  $1("#wsHome").onclick=()=>go("home");
  if($1("#wsRetry")) $1("#wsRetry").onclick=()=>go("cards",{queue:uniq.map(r=>r[0]),i:0,open:false,res:[]});
}
function sheetV(){
  const q=(st.q||"").toLowerCase();
  const list=active().filter(c=>!q||(c.q+" "+c.a+" "+(c.m||"")+" "+(c.k||"")+" "+c.g).toLowerCase().includes(q));
  const by={}; list.forEach(c=>{ (by[c.deck+"|"+c.g]=by[c.deck+"|"+c.g]||[]).push(c); });
  root.innerHTML=`<div class="card ws">${head("Spickzettel",`${list.length} Karten`)}
    <input type="search" id="wsQ" class="wssearch" placeholder="Suchen, z. B. radialis, L5, Kreuzband" value="${esc(st.q||"")}" aria-label="Suchen" autocomplete="off">
    ${Object.entries(by).map(([k,cs])=>`<details class="wsd" ${q||Object.keys(by).length<3?"open":""}><summary>${esc(DECKS.find(d=>d.id===k.split("|")[0]).name)} · ${esc(k.split("|")[1])} <span class="progress">${cs.length}</span></summary>
      <ul class="wslist">${cs.map(c=>`<li><b>${esc(c.q)}</b><br>${esc(c.a)}${c.m?`<br><span class="wsmine">${esc(c.m)}</span>`:""}</li>`).join("")}</ul></details>`).join("")||`<p class="sub">Nichts gefunden.</p>`}
  </div>`;
  back();
  const inp=$1("#wsQ"); inp.oninput=()=>{ st.q=inp.value; const p=inp.selectionStart; sheetV(); const n=$1("#wsQ"); n.focus(); n.setSelectionRange(p,p); };
}
window.Wissen={ render(el){ root=el; if(!["cards","test","sheet"].includes(st.mode)) st={mode:"home"}; draw(); }, stop, count:()=>CARDS.length, cards:CARDS };
})();
