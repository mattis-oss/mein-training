// Kataloge: Muskeln, Übungen, Lebensmittel. Persönliche Daten liegen nur in der Datenbank.
const MUS={ruecken:['Rücken','ruecken'],uruecken:['Unterer Rücken','ruecken'],brust:['Brust','brust'],vschulter:['Vordere Schulter','schultern'],mschulter:['Mittlere Schulter','schultern'],hschulter:['Hintere Schulter','schultern'],rotatoren:['Rotatorenmanschette','schultern'],quads:['Beinstrecker','beine'],hams:['Beinbeuger','beine'],po:['Po','beine'],waden:['Waden','beine'],bauch:['Bauch','bauch'],bizeps:['Bizeps','arme'],trizeps:['Trizeps','arme']};
const GRP={ruecken:'Rücken',brust:'Brust',schultern:'Schultern',beine:'Beine',bauch:'Bauch',arme:'Arme'};
// id|Name|Muskel|Messart (kg, wdh, sek)
const LIB=Object.fromEntries(`latzug|Latzug|ruecken|kg
latzug-neutral|Breites Latziehen im neutralen Griff|ruecken|kg
latzug-eng|Enges Latziehen|ruecken|kg
klimmzug|Klimmzüge|ruecken|wdh
klimmzug-assist|Klimmzüge mit Unterstützung|ruecken|wdh
kabelrudern|Kabelrudern|ruecken|kg
kabelrudern-neutral|Breites Kabelrudern im neutralen Griff|ruecken|kg
rudermaschine|Rudern an der Maschine|ruecken|kg
lh-rudern|Langhantelrudern|ruecken|kg
kh-rudern|Einarmiges Kurzhantelrudern|ruecken|kg
ueberzug-kabel|Überzüge am Kabel|ruecken|kg
rueckenstrecker|Rückenstrecker Maschine|uruecken|kg
hyperext|Hyperextensions (Zusatzgewicht)|uruecken|kg
hyperext-bw|Hyperextensions|uruecken|wdh
kreuzheben|Kreuzheben|uruecken|kg
brustpresse|Brustpresse|brust|kg
brustpresse-liegend|Liegende Brustpresse|brust|kg
bank-multi|Bankdrücken an der Multipresse|brust|kg
bank-lh|Bankdrücken mit der Langhantel|brust|kg
bank-kh|Kurzhantel-Bankdrücken|brust|kg
schraegbank-kh|Schrägbankdrücken mit Kurzhanteln|brust|kg
butterfly|Butterfly|brust|kg
fliegende-kabel|Fliegende am Kabel|brust|kg
liegestuetz|Liegestütze|brust|wdh
schulterpresse|Schulterpresse|mschulter|kg
schulterdruecken-kh|Schulterdrücken mit Kurzhanteln|vschulter|kg
frontheben|Frontheben|vschulter|kg
seitheben-maschine|Maschinen-Seitheben mit gebeugten Armen|mschulter|kg
seitheben-kh|Seitheben mit Kurzhanteln|mschulter|kg
seitheben-kabel|Seitheben am Kabel|mschulter|kg
seitheben-home|Home Seitheben|mschulter|wdh
butterfly-reverse|Butterfly Reverse|hschulter|kg
seal-rows|Breite Kurzhantel Seal Rows|hschulter|kg
face-pulls|Face Pulls|hschulter|kg
aussenrotation|Sitzende Außenrotation|rotatoren|kg
beinpresse|Beinpresse|quads|kg
beinpresse-45|45° Beinpresse|quads|kg
beinstrecker|Beinstrecker|quads|kg
kniebeuge|Kniebeuge|quads|kg
hackenschmidt|Hackenschmidt-Kniebeuge|quads|kg
goblet|Goblet Squat|quads|kg
ausfallschritt|Ausfallschritte mit Kurzhanteln|quads|kg
beinbeuger-sitz|Beinbeuger im Sitzen|hams|kg
beinbeuger-lieg|Beinbeuger im Liegen|hams|kg
rdl-geraet|Rumänisches Kreuzheben am Gerät|hams|kg
rdl-lh|Rumänisches Kreuzheben|hams|kg
kreuzheben-gestreckt|Kreuzheben mit gestreckten Beinen|hams|kg
superband-kreuzheben|Superband Kreuzheben|hams|wdh
hipthrust|Hip Thrust Maschine|po|kg
hipthrust-lh|Hip Thrust mit der Langhantel|po|kg
abduktion|Abduktoren-Maschine|po|kg
waden-stehend|Stehende Wadenpresse|waden|kg
waden-sitzend|Sitzende Wadenpresse|waden|kg
crunch-maschine|Liegende Crunchmaschine|bauch|kg
crunch-kabel|Crunch am Kabel|bauch|kg
plank|Unterarmstütz|bauch|sek
beinheben|Hängendes Beinheben|bauch|wdh
crunch|Crunches|bauch|wdh
bizeps-kh|Bizepscurls mit Kurzhanteln|bizeps|kg
bizeps-kabel|Bizepscurls am Kabel|bizeps|kg
bizeps-maschine|Bizepsmaschine|bizeps|kg
hammercurls|Hammercurls|bizeps|kg
trizeps-kabel|Trizepsdrücken am Kabel|trizeps|kg
trizeps-ueberkopf|Trizepsdrücken über Kopf|trizeps|kg
dips-maschine|Dip-Maschine|trizeps|kg
dips|Dips|trizeps|wdh
kniebeuge-bw|Kniebeugen ohne Gewicht|quads|wdh
ausfallschritt-bw|Ausfallschritte ohne Gewicht|quads|wdh
glute-bridge|Glute Bridge|po|wdh
glute-bridge-1|Einbeinige Glute Bridge|po|wdh
hipthrust-kh|Hip Thrust mit Kurzhantel|po|kg
beinbeuger-slide|Beinbeuger mit Handtuch am Boden|hams|wdh
rdl-kh|Rumänisches Kreuzheben mit Kurzhanteln|hams|kg
wadenheben|Wadenheben im Stand|waden|wdh
wadenheben-kh|Wadenheben mit Kurzhanteln|waden|kg
floorpress-kh|Kurzhantel-Drücken am Boden|brust|kg
liegestuetz-knie|Liegestütze auf den Knien|brust|wdh
pike|Pike-Liegestütze|vschulter|wdh
reverse-kh|Vorgebeugtes Seitheben|hschulter|kg
prone-y|Y-Heben in Bauchlage|hschulter|wdh
pullover-kh|Überzüge mit Kurzhantel|ruecken|kg
rudern-kh2|Vorgebeugtes Kurzhantelrudern|ruecken|kg
handtuch-latzug|Latziehen in Bauchlage mit Handtuch|ruecken|wdh
superman|Superman|uruecken|wdh
seitstuetz|Seitstütz|bauch|sek
deadbug|Dead Bug|bauch|wdh
trizeps-kh|Trizepsdrücken über Kopf mit Kurzhantel|trizeps|kg
liegestuetz-eng|Enge Liegestütze|trizeps|wdh`.split('\n').map(l=>{const[id,name,m,u]=l.split('|');return[id,{id,name,m,u}]}));
// Name|kcal|Eiweiß|Kohlenhydrate|Fett je 100 g|Portion in g|Portionsname (gerundete Richtwerte)
const FOOD=`Haferflocken|370|13|59|7|60|Portion
Müsli ohne Zucker|365|10|62|7|60|Portion
Vollkornbrot|215|7|39|1.5|50|Scheibe
Mischbrot|225|6.5|46|1.2|45|Scheibe
Toastbrot|260|8|48|3.5|25|Scheibe
Brötchen|270|9|54|1.8|55|Stück
Brezel|300|9|58|3|85|Stück
Knäckebrot|350|10|65|2|12|Scheibe
Reis, gekocht|130|2.7|28|0.3|180|Portion
Reis, roh|350|7|78|0.8|70|Portion
Nudeln, gekocht|150|5.5|30|0.9|220|Portion
Nudeln, roh|355|12.5|71|1.8|100|Portion
Vollkornnudeln, roh|345|13.5|63|2.5|100|Portion
Kartoffeln, gekocht|75|2|16|0.1|200|Portion
Süßkartoffel, gekocht|85|1.6|19|0.1|200|Portion
Pommes|290|3.5|38|14|150|Portion
Couscous, gekocht|125|4|24|0.6|180|Portion
Wrap|310|8|51|7.5|62|Stück
Hähnchenbrust, roh|105|23|0|1|150|Stück
Hähnchenbrust, gebraten|160|30|0|4|130|Stück
Putenbrust, roh|105|24|0|1|150|Stück
Putenaufschnitt|105|20|1.5|2|20|Scheibe
Rinderhack|230|19|0|17|125|Portion
Hackfleisch gemischt|250|18|0|20|125|Portion
Rindersteak, roh|130|22|0|4.5|200|Stück
Schweineschnitzel, paniert|230|18|13|12|150|Stück
Bratwurst|295|13|1|27|120|Stück
Gekochter Schinken|115|20|1|3|20|Scheibe
Salami|370|21|1|32|10|Scheibe
Lachs, roh|205|20|0|14|125|Filet
Thunfisch in eigenem Saft|110|25|0|1|130|Dose
Seelachs, roh|80|18|0|0.8|150|Filet
Fischstäbchen|200|13|18|8|30|Stück
Garnelen|85|18|0.5|1|100|Portion
Ei|140|12.5|0.7|10|55|Stück
Tofu|130|14|2|8|100|Portion
Magerquark|67|12|4|0.2|250|Becher
Skyr|63|11|4|0.2|200|Portion
Griechischer Joghurt 10 %|130|6|4|10|150|Portion
Naturjoghurt 1,5 %|48|4|5|1.5|150|Portion
Milch 1,5 %|47|3.4|4.9|1.5|250|Glas
Milch 3,5 %|65|3.4|4.8|3.5|250|Glas
Haferdrink|45|1|7|1.5|250|Glas
Hüttenkäse|95|12|3|4|200|Becher
Gouda|355|24|0|29|25|Scheibe
Mozzarella|250|18|1.5|19|125|Kugel
Mozzarella light|160|19|1.5|8.5|125|Kugel
Feta|265|16|1|22|50|Portion
Frischkäse|240|6|4|22|25|Portion
Parmesan|395|33|0|29|15|Portion
Butter|740|0.7|0.6|82|10|Portion
Olivenöl|885|0|0|100|10|Esslöffel
Rapsöl|885|0|0|100|10|Esslöffel
Whey-Protein|385|78|7|5.5|30|Messlöffel
Proteinriegel|360|33|33|11|50|Riegel
Apfel|54|0.3|12|0.2|150|Stück
Banane|92|1.1|20|0.3|120|Stück
Beerenmix|45|1|8|0.4|100|Portion
Orange|47|1|9|0.2|160|Stück
Weintrauben|70|0.7|16|0.3|150|Portion
Avocado|160|2|3|15|80|Hälfte
Brokkoli|34|3.5|3|0.4|200|Portion
Paprika|33|1.1|6|0.3|150|Stück
Tomaten|20|1|3|0.2|100|Stück
Gurke|13|0.6|2|0.2|150|Portion
Karotten|38|0.9|7|0.2|100|Portion
Blattsalat|14|1.3|1.3|0.2|80|Portion
Zucchini|20|1.8|2.2|0.3|200|Portion
Champignons|22|3|1|0.3|100|Portion
Zwiebeln|32|1.2|6|0.2|60|Stück
Erbsen, gekocht|80|5.5|11|0.6|150|Portion
Mais (Dose)|85|3|15|1.5|100|Portion
Kidneybohnen (Dose)|105|7.5|15|0.6|125|Portion
Kichererbsen (Dose)|125|7|17|2.5|125|Portion
Linsen, gekocht|115|9|17|0.5|180|Portion
Mandeln|600|21|6|52|25|Handvoll
Walnüsse|670|15|8|64|25|Handvoll
Erdnussbutter|620|26|13|50|20|Esslöffel
Honig|320|0.4|80|0|15|Esslöffel
Marmelade|250|0.4|60|0.1|20|Portion
Nuss-Nougat-Creme|540|6|57|31|20|Portion
Ketchup|105|1.2|24|0.2|20|Portion
Mayonnaise|720|1|2|79|15|Esslöffel
Vollmilchschokolade|535|7|57|30|25|Reihe
Zartbitterschokolade|550|8|42|37|25|Reihe
Chips|535|6|51|33|50|Portion
Gummibärchen|340|7|77|0.1|50|Portion
Pizza Margherita|235|10|30|8|350|Stück
Döner im Brot|215|11|20|10|380|Stück
Cola|42|0|10.6|0|330|Dose
Apfelschorle|24|0.1|5.7|0|300|Glas
Orangensaft|44|0.7|9.5|0.2|200|Glas
Bier|43|0.5|3|0|500|Flasche
Passierte Tomaten|32|1.4|5|0.2|200|Portion
Spinat|22|2.8|0.6|0.4|100|Portion
Kokosmilch light|75|0.8|2|7|100|Portion
Linsen, roh|325|24|50|1.6|70|Portion
Linsennudeln, roh|340|25|50|2|100|Portion
Quinoa, roh|360|14|60|6|70|Portion
Räuchertofu|175|18|2|10.5|100|Portion
Hummus|250|7|11|19|50|Portion
Sojadrink|38|3.3|2.2|1.8|250|Glas
Sojajoghurt|50|4|2.5|2.3|200|Portion
Veganes Proteinpulver|380|75|6|5|30|Messlöffel
Reiswaffel|385|8|82|3|8|Stück
Chiasamen|440|19|5|31|15|Esslöffel
Sojasauce|75|8|8|0|15|Esslöffel
Putenhackfleisch|150|20|0|8|125|Portion
Schweinefilet, roh|110|22|0|2|170|Portion
Bacon|285|16|0.5|24|10|Scheibe
Beef Jerky|290|50|12|4|30|Portion
Hamburgerbrötchen|275|8.5|48|5|60|Stück
Gnocchi|160|4|33|0.6|200|Portion
Kochsahne 7 %|105|3|7|7|80|Portion
Grüne Bohnen|32|2|5|0.2|150|Portion
Laktosefreier Skyr|63|11|4|0.2|200|Portion
Kaffee mit Milch|15|0.8|1.2|0.7|200|Tasse`.split('\n').map(l=>{const[n,k,p,c,f,g,pn]=l.split('|');return{name:n,kcal:+k,p:+p,c:+c,f:+f,g:+g,pn}});

// Fertige Trainings: id|Name|Beschreibung|Übung:Sätze:von:bis:Pause
const SETS=`push|Push|Brust, Schultern, Trizeps|brustpresse:3:8:12:120,schulterpresse:3:8:12:120,butterfly:3:10:15:90,seitheben-maschine:3:12:15:60,trizeps-kabel:3:10:15:60
pull|Pull|Rücken, hintere Schulter, Bizeps|latzug:3:8:12:120,kabelrudern:3:8:12:120,ueberzug-kabel:2:10:15:90,butterfly-reverse:3:12:15:60,bizeps-kabel:3:10:15:60
beine|Beine und Po|Der komplette Unterkörper|beinpresse-45:4:8:12:120,rdl-geraet:3:8:12:120,beinstrecker:3:10:15:90,beinbeuger-sitz:3:10:15:90,hipthrust:3:8:12:120,waden-stehend:3:12:15:60
arme|Arme und Schultern|Kleine Muskeln mit kurzen Pausen|schulterpresse:3:8:12:90,seitheben-kabel:3:12:15:60,bizeps-kh:3:8:12:60,trizeps-kabel:3:10:15:60,hammercurls:2:10:15:60,trizeps-ueberkopf:2:10:15:60
express|Ganzkörper kurz|Fünf große Übungen für wenig Zeit|beinpresse-45:3:8:12:90,brustpresse:3:8:12:90,latzug:3:8:12:90,beinbeuger-sitz:2:10:15:60,schulterpresse:2:8:12:90
core|Bauch und unterer Rücken|Als kurzes Extra nach dem Training|plank:3:1:1:45,crunch-kabel:3:10:15:60,deadbug:3:8:12:45,seitstuetz:2:1:1:45,hyperext-bw:3:10:15:60
zuhause|Zuhause ohne Geräte|Nur mit dem eigenen Körper|kniebeuge-bw:3:12:20:60,liegestuetz:3:6:15:75,glute-bridge:3:12:20:60,prone-y:3:10:15:60,ausfallschritt-bw:3:10:15:60,plank:3:1:1:45`.split('\n').map(l=>{const[id,name,sub,x]=l.split('|');return{id,name,sub,ex:x.split(',').map(q=>{const[i,s,lo,hi,r]=q.split(':');return{id:i,sets:+s,lo:+lo,hi:+hi,rest:+r}})}});
