// Copyright (c) 2026 LB IT Cloud SAS. All rights reserved.
// Proprietary source of the LB IT Cloud website. See LICENSE.

/* ---------------------------------------------------------------------------
   LE VOCABULAIRE COURANT DE L'ANONYMIZER — des mots, et rien d'autre.

   Julien, 23/10/2026 : « sur un objet computer AD, computer, il y a une majuscule à computer,
   du coup, il le voit comme un nom propre […] Internet […] Radius […] Ping, Chine, Connect,
   Sync, Mailboxes […] il y a quand même tout un tas de mots du dictionnaire qui ne sont pas
   forcément des noms ». La règle des doutes ne connaissait qu'une chose : une majuscule, et le
   même mot jamais écrit en minuscules ailleurs. Un compte rendu d'informatique écrit en
   français met des majuscules à des mots anglais, et en ouvre ses lignes : sur un texte
   d'essai, douze doutes sur dix-sept étaient faux.

   CE FICHIER DONNE AU MOTEUR CE QUI LUI MANQUAIT : savoir qu'un mot est un mot. Deux listes
   écrites ici même — pas de dictionnaire tiers, donc pas de licence à porter, et un fichier
   hors ligne qui reste léger : le français et l'anglais d'un texte d'informatique, de bureau et
   de réunion, en formes de base. motCourant() retrouve le reste : pluriels, participes,
   féminins, adverbes. Les pays viennent du navigateur lui-même (Intl.DisplayNames), dans les
   deux langues : rien à tenir à jour.

   ET CE QUI NE DOIT PAS SE TAIRE. Un mot courant est aussi, parfois, un prénom ou un nom de
   famille : Petit, Blanc, Berger, Pierre, Olivier, Rose ; Baker, Smith, Will, Hope. Ceux-là
   sont dans NOMS_GARDES et restent des doutes, quoi qu'en disent les listes. Le moteur garde
   aussi, de lui-même, le mot courant qui suit un prénom (« Bill Gates ») et la raison sociale
   faite de mots français (« Crédit Agricole ») : voir doutes() dans anonymizer-engine.js.

   Le prix, dit à Julien le 23/10/2026 : un client dont le nom est un mot ordinaire, écrit
   seul (« Orange », « Total »), n'est plus en orange. Sa place est dans « Noms masqués ».

   Un module de données, pur comme le moteur : ni page, ni réseau, ni stockage, ni import.
   --------------------------------------------------------------------------- */

/** Clé de comparaison : sans accents, en minuscules (la même que norm() du moteur, sans espaces). */
const cle = (mot) => mot.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const liste = (texte) => new Set(texte.trim().split(/\s+/).map(cle));

/* ---------------------------------------------------------------------------
   L'ANGLAIS — celui d'un texte d'informatique, d'un e-mail, d'un compte rendu.
   --------------------------------------------------------------------------- */
const EN = liste(`
about above across after again against ago ahead all almost alone along already also although always among amount
another answer any anybody anyone anything anyway anywhere apart around aside away back bad badly because before
behind below beneath beside besides best better between beyond big both bottom but can cannot certain certainly
clear clearly close common could course despite down during each early easy either else elsewhere end enough
even ever every everybody everyone everything everywhere except far few fine first following for forth forward
from front full further furthermore general good great half hardly hence her here hers herself high him himself
his how however if inside instead into its itself just last late lately later least less like likely little long
low main many maybe mean meanwhile might mine more moreover most mostly much must myself near nearly neither never
nevertheless new next nice nobody none nor not nothing now nowhere off often old once one only onto open other
others otherwise ought our ours ourselves out outside over overall own particularly past per perhaps plus pretty
quite rather really right same several shall she should since some somebody somehow someone something sometimes
somewhat somewhere soon still such than that the thee their theirs them themselves then there thereby therefore
these they thing things this thorough those though through throughout thus till today together too toward towards
under underneath unless unlike until unto up upon upward very via was well were what whatever when whenever where
whereas wherever whether which while who whoever whole whom whose why with within without yes yet you your yours
yourself yourselves

ability absence abuse academy accent acceptance accident accommodation accord accountant accuracy achievement acid
acquisition addition adjustment adoption adult advance advantage adventure advertising advice advisor affair
afternoon age agency agenda agreement aid aim air aircraft airline airport alarm album alcohol alliance allowance
alternative ambition ambulance amendment analyst anchor angle animal anniversary announcement anxiety apartment
apology appeal appearance appetite applause apple appointment appreciation approach area argument arm army
arrangement arrival arrow art article artist aspect assembly assertion assistance association assumption
atmosphere attempt attendance attitude attorney audience autumn average award awareness baby background bag
ball band bank banner bargain barrier basket bath battle bay beach beam bean bear beat beauty bed bedroom beer
beginning behalf behavior behaviour belief bell belt benefit bicycle bike bird birth birthday biscuit bite blade
blame blanket blood blow board boat body bomb bone bonus book booking boom boost border boss bottle boundary bow
bowl box boy brain brake bread breakdown breakfast breath brick brief brother brush building bulk bullet bunch
burden business butter buyer cabinet cake calculation camp campaign campus cancer candidate cap captain car carbon
care career cargo carpet cart cartoon castle cat cattle caution ceiling celebration cent century ceremony chair
chairman chamber champion championship chance chapter character charity charter cheese chemistry chest chicken
chief child childhood chocolate choice church cigarette cinema circle circumstance citizen city civilian claim
clause clerk climate clinic clothes clothing club clue coach coal coast coat coffee coin collapse colleague
college colony color colour comedy comfort commander commerce commission commitment committee commodity company
comparison competition competitor complaint completion complexity composition compromise concept concern concert
conclusion conduct conference confidence confirmation confusion congress consciousness consensus consent
consequence conservation consideration consistency constraint construction consultant consultation consumption
contest continent contribution convention conversion conviction cook cooperation coordinator copper corner
corporation correction correspondent corridor cottage cotton council counsel country county couple courage court
cousin cow crack craft crash cream creation creature credibility crew crime criminal crisis criterion critic
criticism crop cross crowd crown cruise cup cure currency curriculum curtain curve cushion custody dad damage dance
danger darkness daughter dawn day dealer death debate debt decade decision deck declaration decline decrease deer
defeat defence defense deficit degree delight demand democracy demonstration density departure deposit depression
depth deputy desert desire desk destruction detective determination diagram diamond diary diet difference
difficulty dimension dinner diploma direction director dirt disaster discipline discount discovery discussion
disease dish dismissal disorder dispute distance distinction district division divorce doctor doctrine dog dollar
donation door dose doubt dozen drama drawing dream dress drink duty dust ear earth ease east economy education
effect efficiency effort egg election electricity elephant elite emergency emotion emphasis empire employee
employer employment encounter encouragement enemy energy engagement engineer engineering enquiry entertainment
enthusiasm entrance envelope episode equipment equity era essay essence establishment estate estimate ethics
evaluation evening evidence evolution exam examination excellence excess excitement excuse executive exercise
exhibition existence expansion expectation expedition expenditure expense experience experiment expert expertise
explanation explosion exposure expression eye fabric face facility fact factor factory faculty failure faith fall
fame family fan fantasy farm farmer fashion father fault favor favour fear fee feeling fellow female fence festival
fever fiction fight figure film finance finding finger fire firm fish fishing fitness flavor flavour fleet flesh
flight flood floor flower fly focus fog food fool foot football forecast foreigner forest fortune forum foundation
fraction fragment freedom friend friendship fruit fuel fun fund funding funeral furniture future gain gallery game
gang gap garage garden gas gear gender gene generation genre gentleman gesture gift girl glance goal god golf
government governor grade graduate grain grandfather grandmother grass gravity greeting ground growth guarantee
guard guest guidance guideline guilt guitar gun habit hair hall harbour harbor hardship harm harmony hat hate
headline headquarters healthcare heart heat heaven height hell helicopter hero highlight highway hint hip historian
hobby hole holiday honey honour honor hook horizon horror horse hospital hostage hotel hour house household housing
human humour humor hunger husband ice ideal idea illness illusion illustration imagination impact implementation
implication importance impression improvement incentive inch income increase independence indication individual
industry inflation influence initiative injury innovation inquiry insect inspection inspector inspiration
institute institution instruction instrument insurance intelligence intensity intention interest interpretation
intervention interview introduction invasion investigation investment investor invitation iron island isolation
jacket jail jewel joint joke journalist journey joy judge judgment judgement juice jump jungle jury justice
justification kid kill kingdom kitchen knee knife knowledge lab laboratory labour labor lack lady lake lamp land
landscape lap laugh law lawyer leader leadership leaf league leather lecture leg legend legislation leisure lemon
lender length lesson letter liability liberty lie lift limitation lip literature litigation loan lobby logic loss
luck lunch luxury magazine magic magnitude maid majority makeup male mall manner manufacturer manuscript marble
margin market marketing marriage mask mass material math mathematics maximum mayor meal meaning measure measurement
meat mechanism medal medicine medium memorial mention merchant mercy merit mess metal meter metre middle midnight
milk million mineral minimum minister ministry minority minute miracle mirror mission mistake mixture mobility mom
moment money monkey month mood morning mortgage mother motion motivation motor mountain mouth movement movie mud
murder muscle museum music musician myth nail narrative nation nationality nature navy neck negotiation neighbour
neighbor neighbourhood neighborhood nerve nest newspaper night noise nomination nonsense norm north nose novel nut
objection obligation observation obstacle occasion occupation ocean odds offence offense officer official oil
opening opera opinion opponent opportunity opposition orange orchestra organ origin outcome outfit outlet outline
outlook oven ownership oxygen pace pain paint painting pair palace pan paper parade paragraph parent parliament
participant participation particle partnership party passage passenger passion pasta patent patience patient
patrol pause payment peace pen penalty pencil pension pepper percentage perception period person personality
perspective pet petrol phase phenomenon philosophy photo photograph photographer phrase physician physics piano
picture pie piece pig pile pill pitch pity plane planet plant plastic plate player pleasure pledge plenty plot
pocket poem poet poetry police politician politics poll pollution pond population portion portrait position
possession possibility pot potato pound poverty powder practice practise practitioner praise prayer precision
prediction pregnancy premise preparation prescription presence presentation preservation president press pressure
prevention pride priest principal principle prison prisoner prize producer profession professor profit programme
promise promotion proof proportion proposal prosecution prospect prosperity protest province psychology pub
publication pupil purchase purpose puzzle quality quantity quarter queen quest quote race racing radio rail railway
rain rank ratio reaction reader reality realm rear reasoning rebel receipt reception recession recipe recognition
recommendation reduction referee reference reflection reform refugee refusal regime regulation rejection relation
relationship relative relaxation reliability relief religion rent repair replacement reporter representation
representative republic reputation rescue research researcher reservation resident residence resignation
resistance respect responsibility rest restaurant retirement revenue revolution reward rhythm rice rider rifle
rise ritual rival road rocket romance roof rope royalty rubber rugby rumour rumor sake salad salary sale sample
sanction sand satellite satisfaction sauce scandal scenario scene scheme scholar scholarship school science
scientist score sea season seat secretary sector seed seminar senate senator sense sentence sentiment servant
settlement shade shadow shame shareholder sheep shelf shelter ship shirt shock shoe shop shopping shore shot
shoulder shower sight silence silk singer sir sister situation skill skin sky sleep slice slope smell smile smoke
snake soap soccer society sock soil soldier son song soul soup south speaker speech spending sphere spirit sport
spouse spy squad stability stadium staff stake stance statement statue stomach stranger strategy straw strength
stretch struggle student studio study stuff style subject substance success sugar suggestion suicide suit sum
summer sun supermarket supplier supporter surface surgeon surgery surprise surrender survey survival survivor
suspect suspicion symptom sympathy tactic tail tale talent tank tape taxi tea teacher teaching tear technician
technique technology teen teenager telephone television temperature tendency tennis tension tent territory terror
terrorism testimony textbook theatre theater theft theory therapy thesis thought throat throne thumb tide tie
timber tobacco toe toilet tomato ton tongue tooth tour tourism tourist tournament tower town toy tradition tragedy
trail trainer trait transition translation transportation trap treasure treatment treaty trend trial triangle
tribe tribute trick trip troop trouble truck truth tube tune turnover tutor twin uncle understanding uniform
universe university vacation valley van variation variety vegetable vehicle venture venue verdict verse vessel
veteran victim victory village violence virtue visit visitor voice vote voter wage war warehouse warrior waste
water wave wealth weapon weather wedding week weekend weight welfare west wheel whisky wife wildlife wind wine
winner wire wisdom witness woman wonder wool worker workshop worry wound yard year youth

ask become begin believe bring call come consider continue could create die do expect feel find follow get give go
happen have hear help hold include keep know lead learn leave let lie like live look lose make may meet move need
offer pay play provide put reach read remain remember report run say see seem sell send serve set show sit speak
spend stand start stay suggest take talk tell think try turn understand use wait walk want watch win work would
write
abandon absorb accept accompany accomplish accuse achieve acknowledge acquire adapt adjust admire admit adopt
advertise advise advocate afford agree alter amend analyse analyze announce annoy anticipate apologise apologize
appear apply appoint appreciate argue arise arrange arrest arrive assess assist assume assure attach attain
attend attract avoid bake bang beg behave belong bend bind bless boil bore borrow bother bounce breathe breed
broadcast burn burst bury buy calculate cancel carry cast catch celebrate challenge charge cheat cheer chew choose
cite classify climb cling collect combine command comment commit communicate compare compete compile complain
complete comply compose comprise concentrate conceive conclude condemn confess confine confirm confront
congratulate consist constitute construct consult consume contain contemplate contribute convey convince
cooperate coordinate correct correspond cost count cover crawl creep criticise criticize crush cry dare deal
debate decide declare decorate dedicate defend define delay deliver demonstrate denounce depart depend depict
deprive derive descend describe deserve destroy determine develop devote dig direct disagree disappear discover
discuss dismiss dispose distinguish distribute disturb dive divide donate drag draw drift drive drown dry earn eat
educate elect eliminate embrace emerge emphasise emphasize employ encourage endorse endure engage enhance enjoy
ensure enter entertain equip escape establish evaluate evolve exaggerate examine exceed excite exclude exhibit
exist expand explain explode exploit explore expose express extend fail fancy feed fill finish fit fix flee float
fold forbid forget forgive found freeze frighten fry fulfil fulfill gather gaze generate govern grab greet grin
grip grow guess hang harm heal hesitate hide hire hit hug hunt hurry hurt identify ignore illustrate imagine
implement imply impose impress improve incorporate indicate induce inform inherit inject injure insert insist
inspect inspire instal instruct intend interpret interrupt introduce invent invest investigate involve isolate jog
justify kick kiss knock label land lay lean leap lend listen lock maintain manufacture marry master measure mind
miss mix modify motivate mount negotiate nod nominate notice obey object oblige observe obtain occupy occur offend
operate oppose organise organize originate overcome owe pack paint participate pass perceive perform permit
persuade pick place plead please plunge polish possess pour pray predict prefer prepare preserve presume pretend
prevail prevent proceed proclaim produce prohibit promote pronounce propose prosecute protect prove provoke
publish punch punish pursue qualify quit raise realise realize recall receive reckon recognise recognize
recommend reconcile recover recruit reduce refer reflect refuse regain regard regret reinforce reject relate relax
rely remark remind render renew repeat reply represent reproduce request resemble resign resist resolve respond
restrict retain retire retreat reveal reverse revise ride rip roll rub ruin rule satisfy scream secure seek seize
separate settle shake shed shine shoot shout shrug sigh sing sink ski slide slip smash solve speak specify spell
spill spin spit spoil spread squeeze stab stare steal steer stimulate sting stir strengthen stress strike strip
strive submit succeed suck suffer supervise suppose suppress surround survive suspend sustain swallow swear sweep
swim swing tackle taste teach tempt tend terminate thank threaten throw tolerate touch trace transform translate
travel treat tremble trust undergo undermine undertake unite urge utilise utilize vary violate wake wander warn
wash weaken wear weigh welcome whisper wipe wish withdraw worry wrap yield
am are been began begun bent bit bitten blew blown bore born bought brought broke broken built burnt came caught
chose chosen clung crept dealt did does done drank drawn drew driven drove drunk dug eaten fallen fed felt fled
flew flown forbade forgot forgotten forgave forgiven fought froze frozen gave given gone got gotten grew grown had
has heard held hid hidden hung kept knew known laid lain led lent lit lost made meant met mistook paid ran rang
risen rode sang sank sat saw seen sent shaken shone shook shot shown slept slid sold sought spent spoke spoken
sprang stood stole stolen stuck struck stung sung sunk swept swore sworn swum swung taken taught threw thrown told
took tore torn understood undertook went woke woken won wore worn written wrote children men women people feet
teeth mice geese

able absent absolute abstract academic acceptable accessible accurate actual acute additional adequate adjacent
administrative adverse affordable afraid aged aggressive agricultural alive allied amazing ambitious ancient angry
annual anonymous anxious apparent appropriate approximate arbitrary architectural armed artificial artistic asleep
athletic atomic attractive authentic autonomous awful awkward bare beautiful beneficial biological bitter bizarre
blind blonde blue bold boring brave bright brilliant broad brutal busy calm capable careful casual cautious central
cheap chronic civil classic classical clever clinical coastal cold collective colonial comfortable commercial
comparable compatible competitive comprehensive compulsory conceptual concrete confident confidential conscious
consecutive conservative considerable consistent constant constitutional constructive contemporary content
continental continuous contrary controversial convenient conventional cool corporate costly countless crazy creative
crucial cruel cultural curious cute daily damp dangerous dark dead deaf dear decent decisive deep defensive
definite deliberate delicate delicious democratic dense dependent depressed desirable desperate detailed different
difficult distant distinct diverse divine domestic dominant dramatic dull dumb eager eastern economic educational
effective efficient elaborate elderly electoral electric electrical electronic elegant eligible embarrassing
emotional empirical empty endless enormous entire environmental equal equivalent essential eternal ethical ethnic
eventual everyday evident evil exact excellent exceptional excessive exciting exclusive exotic expensive
experienced experimental explicit extensive extra extraordinary extreme fair false familiar famous fantastic fast
fat fatal favourable favorable favourite favorite federal feminine fierce financial fiscal flat flexible fluid fond
foolish foreign formal former forthcoming fortunate fragile frequent fresh friendly frightened frozen functional
fundamental funny furious generous gentle genuine giant glad glorious gorgeous gradual grand grateful grave grim
gross guilty handsome happy hard harsh healthy heavy helpful historic historical holy honest horizontal horrible
hostile hot huge humble hungry identical ill illegal immediate immense imperial implicit important impossible
impressive inadequate incredible independent indirect industrial inevitable infinite influential informal inherent
inner innocent instant institutional integral intellectual intelligent intense intensive interactive interested
interesting intermediate international intimate invisible irrelevant isolated keen known large latest lazy leading
legal legislative legitimate lengthy liberal linear literary lively living logical lonely loose loud lovely loyal
lucky mad magnetic mandatory marginal married massive mature meaningful medical medieval mental mere mild minimal
minor missing mixed moderate modern molecular monetary monthly moral mortal multiple municipal musical mutual naked
narrow nasty national natural naval neat necessary negative neighbouring nervous neutral noisy normal northern
notable nuclear numerous obscure obvious occasional odd offensive okay olympic operational opposite optimistic
optional oral ordinary organic original outdoor outer outstanding overseas painful pale parallel parental
parliamentary partial particular passive peaceful peculiar perfect permanent persistent personal physical plain
pleasant poetic polite political poor popular portable positive possible potential powerful practical precious
precise predictable pregnant preliminary prepared presidential previous prime prior probable productive
professional profitable profound progressive prominent promising proper proposed prospective protective proud
provincial psychological pure purple quick quiet radical rapid rare rational raw ready realistic reasonable recent
red redundant regional regular regulatory related relaxed relevant reliable religious reluctant remarkable
renewable repeated republican residential respective responsible rigid romantic rough round rude rural sacred sad
safe satisfactory scared scientific seasonal secondary selected senior sensible sensitive serious severe shallow
sheer shy sick significant silent silly similar sincere single skilled slight slim slow smart smooth social soft
solar sole solid sophisticated sorry southern spare spatial special specific spectacular spiritual splendid
spontaneous stable statistical steady steep sticky stiff straight strange strategic strict striking structural
stupid subjective subsequent substantial subtle successful successive sudden sufficient suitable sunny superb
superior supreme surprising suspicious sustainable symbolic sympathetic systematic tall technical teenage
temporary tender terrible terrific theoretical thick thin thirsty tight tiny tired tough toxic traditional tragic
tremendous tropical true typical ugly ultimate unable uncertain unclear underlying unemployed unexpected unfair
unfortunate unique united universal unknown unlikely unusual upper upset urban urgent useful useless usual vague
valid valuable various vast verbal vertical viable vibrant violent visible visual vital vivid vocal voluntary
vulnerable warm weak wealthy weekly weird western wet wicked wide widespread wise wonderful wooden worried worse
worst worthy wrong yellow young

zero two three four five six seven eight nine ten eleven twelve thirteen fifteen twenty thirty forty fifty sixty
hundred thousand billion trillion second third fourth fifth sixth seventh eighth ninth tenth twice noon tonight
yearly daytime nighttime
english french german spanish italian chinese japanese indian american british european african asian canadian
australian russian dutch belgian swiss portuguese polish swedish norwegian danish finnish greek turkish arabic
hebrew korean brazilian mexican irish scottish welsh austrian
europe africa asia america oceania antarctica emea apac latam

access account action activate activation active activity adapter address admin administrator advanced agent
alert alias allocate allocation allow analysis analytics antivirus app appliance application approval approve
architecture archive array assessment asset assign assignment attachment attack attribute audit auth authenticate
authentication authenticator authority authorization authorize auto automate automatic automatically automation
availability available backend backlog backup bandwidth bar base baseline basic batch benchmark beta binary bit
blob block board boot bootstrap bot bounce branch breach bridge broker browser bucket buffer bug build builder
bundle bus button byte cable cache calendar camera capacity capture card carrier catalog catalogue category cell
center centre certificate certify chain change channel chart chat check checkbox checklist checkout checkpoint
checksum child chip cipher circuit class clean cleanup clear click client clipboard clock clone close cloud
cluster code collection column command commit communication community compatibility compile compiler component
compress compression compute computer computing condition config configuration configure conflict connect
connected connection connectivity connector console consumer contact container content context contract control
controller conversation convert cookie copy core count counter credential credit criteria critical cron cursor
custom customer customize customise cutover cycle daemon dashboard data database dataset date deadline debug
decommission decrypt decryption default define definition delegate delegation delete deletion delivery demo deny
dependency deploy deployment deprecated description design desktop destination detail detect detection developer
development device diagnose diagnostic diagnostics dial dialog dialogue digital directory disable disabled
disconnect disk dispatch display distribution dock docking document documentation domain download downtime draft
drive driver drop dump duplicate dynamic edge edit edition editor element email embedded emulator enable enabled
encrypt encrypted encryption endpoint engine enroll enrol enrollment enrolment enterprise entity entry environment
error escalate escalation event exception exchange exclude exclusion execute execution exit expiration expire
expiry explorer export extension external extract factory fail failover failure fallback farm feature feed feedback
fetch field file filter firewall firmware flag flash flow folder font fork form format frame framework function
gateway generate generic global governance grant graph grid group guest guide handler handset hardware hash header
health heap help history hit home homepage host hostname hosting hotfix hotline hub hybrid icon identifier identity
image import inbox incident index info information infrastructure inherit inheritance initial input insight
install installation installed installer instance integrate integration integrity interface internal internet
interval intranet inventory invite invoice issue item job join journal kernel key keyboard keyword kickoff kiosk
label language laptop latency launch launcher layer layout lease legacy level library licence license licensing
lifecycle limit line link list listener load local locate lock log login logon logout lookup loop machine mail
mailbox maintenance malware manage managed management manager manifest manual map mapping master match media
member membership memory menu merge message metadata method metric migrate migration milestone mirror mobile mode
model modem module monitor monitoring mount mouse multi native navigation network networking node notification
notify object office offline onboarding offboarding online operation operator option orchestration order
organisation organization outage outbound output owner package packet page pane panel parameter parent parse
parser partition partner password patch path pattern payload peer pending performance permission persistent phone
pilot pin ping pipeline pixel platform plugin pointer policy pool popup port portal post power preference prefix
premium preview primary print printer printing priority privacy private privilege procedure process processing
processor product production profile program programming progress project prompt property protection protocol
provider provision provisioning proxy public publish publisher pull purge push query queue quota radius random
range rate reboot recipient record recovery redirect redundancy refresh region register registry release remote
remove rename render replica replicate replication report repository request require requirement reset resolution
resolve resource response restart restore restriction result retention retry revoke ring role rollback rollout
root route router routing rule runtime sandbox save scale scan scanner schedule scheduler schema scope screen
screenshot script search secret section secure security segment select selection sender sensor sequence serial
server service session setting settings setup share shared sharing shell shortcut sign signal signature signing
signin signout site size slot smartphone snapshot socket software solution source space spam spec specification
speed split spool sprint stack stage staging standard standby start startup state static station status storage
store stream string subnet subscription suite summary supervisor support switch symbol sync synchronisation
synchronise synchronization synchronize syntax system table tablet tag target task team template tenant terminal
test text theme thread threat threshold ticket ticketing tier timeout timer timestamp token tool toolbar topic
trace track traffic transaction transfer transport tree trigger troubleshoot troubleshooting trust tunnel tutorial
type unit unlock update upgrade upload uptime usage user utility validate validation value variable vault vendor
verify version video view virtual visibility volume vulnerability wallet warning web webcam webhook webinar website
widget wifi wiki window wireless wizard workflow workgroup workload workspace workstation wrapper write zone
admins apps docs dev devs prod repo repos ops infra sec auth cert certs env temp tmp misc etc
broadband cellular ethernet fiber fibre hotspot bluetooth wired uplink downlink trunk spanning throughput jitter
hop traceroute lookup forwarder resolver relay mailflow outbox drafts junk quarantine phishing spoofing spoof
hypervisor passkey passwordless biometric fingerprint captcha supplicant wallpaper screensaver taskbar
deduplication dedup failback hotswap keystore truststore keychain keytab sharepoint onedrive

and the a an of to in on at by is it be as or if so no not are do does did can could shall should may might must
this that these those what who how all any both each more most other some own same than too very just also even
still well way old high new big small great little good bad right left top real true false full empty free open
closed current previous recent next last whole little enough
return name number kind title step side risk word price present review add case term cut reason verb room short
duration quote quotation decimal registration author remediation sheet replace collector orphan light modal
break problem posture scroll tax stack strong mock head heads rotate federate federated deviate differ shape
blocker accordion stroke legend speed pop undo globe marker inset handover variant lower blank markup
completeness complete unlimited render renderer indicator executable reachable transparent interruption issuance
conform conformant wording basis stamp chip coverage cadence bound tile spot cumulative inverse helper intrusion
warranty severity diagnosis deferral verbose flaw nearest numeric spreadsheet filename digit transcript
packager gigabyte megabyte kilobyte terabyte saturation hand tech toggle generator literal decoder encoder
constrain supersede supersedence generalise generalize contradict transitional runner mute elevation algorithm
compact reproduction timeline handshake capital viewer redirection responsive rewrite compass sensitivity canvas
offset manageable granularity handful conceivable heterogeneous topology designate downloader immune tight shrink
roaming overview undone unassigned enforce risky replay prioritise prioritize blend entitle preload chassis
thumbprint peripheral shutdown persistence truly resize freely reusable scatter decode typeface erase resume
clickable antialias monospace leftover hexadecimal subsystem interaction retrieval caller length width height row
tab front bottom stop pause halt resume abort cancel skip proceed submit approve reject accept decline
read readable readonly write writable stale idle outdated maximal mitigate mitigation supply denominator newest
sidecar pulse harden hardening unmeasured vector weak weaker headcount classification amber elevated forbidden
easy easier timed being undefined null none true false yes okay matter matters reason reasons logistics penetration
residual eligibility defensible disclaimer disclaim encoding encode anonymize anonymise anonymized anonymised
invalid safety arbitrate deviation foreground background alternate conditional uninstall issuer copyright
oldest fourteen indicative suitability transmit verbatim unmanaged example digits rebuild rebuilt saturation
handing flip recreate overlap telemetry unavailable gauge configurable lockout egress ingress ingestion inbound
outbound obsolete enumeration enumerate differential intent dual compliant exportable rotation roadmap blocker
presented alongside cookieless customisation customization usable unreachable deadlock afterwards earlier
incomplete fewer rationalisation rationalization unwanted parallelism beforehand organisational organizational
zoom simply protector underline tabular ellipsis currently encoded contractual warrant simulation delta heading
contradicts helpers pricing dictionary presenting returned stopped added skipped marked handled
problem problems question questions object objects subject issue issues answer answers ticket tickets
area areas mail mails email emails news story stories plan plans paper papers story fact facts
white black green grey gray brown pink red blue yellow purple violet dark
occurrence compliance revocation price uppercase lowercase worth applicable toast prerequisite coercion
progression frequency battery opacity said swap continue trash larger going prose pastel divergent divergence
major trade fully tick veto handling detector removal gutter diverge vanish canon tomorrow super changelog brand
marking helpdesk servicedesk became doing compilation elapsed especially reliably fictitious intercept wildcard
bastion joker chevron omission federation rollup ineligible extraction inference sound square reflex probably
ladder combination thumbnail recurring shortened reuse accumulate affect deduce widening extent confused handout
vision revision validity bookmark caption placeholder worthwhile retrieve curated precedence emit skew sixteen
writer halves omitted cramped stylesheet defer available unavailable dropdown checkbox radio slider tooltip
`);

/* ---------------------------------------------------------------------------
   LE FRANÇAIS — celui d'un compte rendu, d'un e-mail, d'une procédure.
   --------------------------------------------------------------------------- */
const FR = liste(`
afin ailleurs ainsi alors après assez aucun aucune aujourd auparavant auprès aussi aussitôt autant autour autre
autrefois autrement avant avec beaucoup bien bientôt car ceci cela celle celui cependant certes cet cette ceux
chacun chacune chaque chez comme comment contre dans dedans dehors déjà demain depuis derrière désormais dessous
dessus devant donc dont durant elle elles encore enfin ensemble ensuite entre envers environ étant eux face fois
guère hélas hier hors ici jadis jamais jusque lequel laquelle lesquels leur leurs loin lors lorsque lui maintenant
mais malgré même moins néanmoins notamment nous parce parfois parmi partout pendant peu plusieurs plutôt pour
pourquoi pourtant près presque puis puisque quand quant quel quelle quelque quelquefois quoi quoique sans selon
seul seule seulement sinon soit sous souvent sur surtout tandis tant tard tel telle tôt toujours tous tout toute
toutes toutefois très trop vers voici voilà vous également ensemble davantage dorénavant aussitôt volontiers

abonnement abord absence accent acceptation accès accident accompagnement accord accroissement accueil achat
acheteur acquisition acte acteur action actionnaire activation activité actualité adaptation addition adhérent
adhésion administrateur administration adresse adulte affaire affichage affiche âge agence agenda agent
agglomération agriculteur agriculture aide aile aire ajout ajustement alerte algorithme alimentation alinéa allée
alliance allocation allure alternance alternative amélioration amende ami amitié amont aval ampleur analyse
anciennement animal animateur animation année anniversaire annonce annuaire annulation anomalie antenne antivirus
août apparition appartement appel application apport apprentissage approbation approche appui argent argument arme
armée armoire arrêt arrêté arrivée arrondissement art article artiste ascenseur aspect assemblée assiette
assistance assistant associé association assurance atelier atout attaque attente attention attestation attitude
attribut attribution audit auditeur augmentation auteur authentification auto automatisation automne autonomie
autorisation autorité autoroute avance avancement avantage avenant avenir aventure avenue avion avis avocat axe
bagage baie bail baisse balance balise banc bande banlieue banque barre barrière base bataille bateau bâtiment
batterie besoin bibliothèque bilan billet blessure bloc blocage bois boisson boîte bonheur bord bouche boucle
boulevard bout bouteille bouton branche bras bruit budget bulletin bureau cabinet câble cadre café cahier caisse
calcul calendrier camion campagne canal candidat candidature capacité capitale capteur caractère carburant carnet
carrière carte catalogue catastrophe catégorie cause cellule centaine centre cercle certificat certification
chaîne chaise chambre champ chance changement chanson chant chantier chapitre charge chargement charte château chef
chemin chemise chèque cheval cheveu chien chiffre chiffrement chimie choix chose ciel cinéma circonstance circuit
circulation citation cité citoyen clarté classe classement clavier clé clef client clientèle climat clinique clôture
club code cœur coffre collaborateur collaboration collectivité collège collègue colonne combat comité commande
commencement commentaire commerce commerçant commissaire commission commune communauté communication compagnie
comparaison compétence compétition complément comportement composant composition compréhension compromis
comptabilité comptable compte compteur concept conception concert concours concurrence concurrent condition
conducteur conduite conférence confiance confidentialité configuration confirmation conflit conformité confort
congé connaissance connexion conseil conseiller consentement conséquence conservation considération consigne
consommateur consommation constat construction consultant consultation contact contenu contexte continent
contrainte contrat contribution contrôle contrôleur convention conversation coordination copie corps correction
correctif correspondance correspondant cotisation côté couche couleur coup coupure cour courant courriel courrier
cours course coût coutume couverture création crédit crise critère critique croissance cuisine culture cycle dame
date débat débit début décembre décès décision déclaration décret défaut défense définition degré délai délégation
délégué demande démarche démarrage déménagement démission démonstration département dépannage départ dépendance
dépense déploiement dépôt député dérogation dessin destinataire destination détail détection développement devis
devise diagnostic dialogue dictionnaire difficulté dimension diplôme directeur direction dirigeant discours
discussion disponibilité disposition dispositif disque distance distribution doigt domaine domicile dommage don
donnée dos dossier douane doute droit durée eau écart échange échantillon échec échelle école économie écoute
écran écriture édifice édition éducation effet efficacité effort égalité église élection électricité élément élève
émetteur émission emploi employé employeur emplacement enfant engagement enjeu enquête enregistrement enseignant
enseignement entité entrée entreprise entretien envie environnement envoi époque équilibre équipe équipement
erreur escalier espace espèce espoir esprit essai essence établissement étage étape état été étoile étranger étude
étudiant euro événement évolution examen exception exécution exemple exercice exigence existence expérience expert
expertise explication exploitation exportation exposition expression extension extérieur extrait fabricant
fabrication facteur facture faculté faiblesse faille faim famille fatigue faute fauteuil faveur femme fenêtre ferme
fête feu feuille février fibre fichier figure fil filiale fille film fils filtre finance financement flotte flux
foi fonction fonctionnaire fonctionnement fond fondation fonds force forêt forfait formalité format formation forme
formulaire foule fournisseur fourniture fraction frais frère frontière fruit fuite fusion gain garantie garçon gare
gauche gendarme génération genre gens geste gestion gestionnaire gouvernement goût grâce grade graphique grève
groupe guerre guichet guide habitant habitude hausse haut hauteur hébergement hébergeur héritage heure histoire
historique hiver homme honneur hôpital horaire hôte hôtel huile humeur hypothèse identifiant identité île image
immeuble impact implantation importance impôt impression imprimante incendie incident inconvénient indemnité
indicateur indice industrie infection information informatique infrastructure ingénieur inscription insertion
installation instance institut institution instruction instrument intégration intelligence intention interdiction
intérêt intérieur interface interlocuteur intermédiaire interprétation intervalle intervenant intervention
introduction inventaire investissement invitation jambe janvier jeu jeudi jeunesse joie joueur jour journal
journaliste journée juge jugement juillet juin juridiction justice justificatif kilomètre laboratoire lac lait
langage langue lecteur lecture légende législation lendemain lettre levée libellé liberté librairie licence
licenciement lien lieu ligne limite liquidation liste lit litige livraison livre local localisation locataire
logement logiciel loi loisir longueur lot lumière lundi lycée magasin main maintenance mairie maison majorité mal
malade maladie manche mandat manière manifestation manque marchandise marché marge mariage marque masse match
matériel matière matin mécanisme médecin médecine média membre mémoire menace ménage mensualité mention mer
mercredi mère messagerie mesure métier mètre métropole meuble midi migration milieu militaire millier million
ministre ministère minute mission mobilier mobilité mode modèle modification module moitié moment monde monnaie
montagne montant morceau mort mot moteur motif mouvement moyen moyenne municipalité mur musée musique naissance
nation nationalité nature navigateur navire nécessité négociation neige niveau nœud noeud nom nombre norme note
notification nouveauté novembre nuit numéro objectif obligation observation obstacle occasion octobre odeur œil
œuvre office offre oiseau ombre onglet opérateur opération opinion option orage ordinateur ordonnance organisation
organisme orientation origine outil ouverture ouvrage ouvrier page paiement pain paix palais panne panneau papier
paquet paragraphe parc parcours parent parking parole part partage partenaire partenariat parti participant
participation partie passage passager passé passeport passerelle passion patient patrimoine patron pays paysage
peau peine peinture pensée pension pente période périmètre périphérique permis permission personnage personnel
perspective perte pétrole peuple peur pharmacie phase phénomène photo phrase physique pièce pied piste pivot place
plafond plage plaine plainte plaisir plan planète plante plateau plateforme plein pluie plupart poche poids point
pointe poisson police politique pompier pont population port porte portée portefeuille portail portable porteur
position possibilité poste pouvoir pratique précision préfecture préférence préjudice prélèvement prénom
préparation présence présentation président presse pression prestataire prestation preuve prévention prévision
principe printemps priorité prise prison prix procédure procès processus production produit professeur profession
professionnel profil profit programme progrès projet promenade promesse promotion propos proposition propriétaire
propriété protection protocole province provision publication public publicité qualité quantité quart quartier
queue quotidien racine raison rang rapport rapprochement rattachement réaction réalisation réalité rebord récepteur
réception recette recherche récit réclamation recommandation reconnaissance recours recrutement rédaction
redémarrage redevance réduction référence référent référentiel réflexion réforme refus regard région registre
règle règlement réglage regret relance relation relevé religion remarque remboursement remise remplacement
rémunération rencontre rendement renfort renouvellement renseignement rentrée réparation repas répertoire repos
représentant reprise république réseau réservation réserve résidence résiliation résistance résolution respect
responsabilité ressource restaurant reste résultat retard retour retrait retraite réussite rêve revenu revue rideau
risque robe rôle roman rond route rubrique rue rupture saison salaire salarié salle salon sanction santé sauvegarde
savoir scène science secours secret secrétaire secteur section sécurité séjour sel semaine sens sentiment
séparation septembre série serveur service session seuil siècle siège signal signalement signature situation
société sœur soin soir sol soldat solde soleil solution somme sommeil sommet son sondage sort sortie souci souhait
source sourire souris soutien souvenir spécialiste spectacle sport stade stage stagiaire standard station
stationnement statistique statut stock stockage stratégie structure style succès succursale sujet supervision
supplément support suppression surface surveillance syndicat synthèse système tableau tâche taille tarif taux taxe
technicien technique technologie téléphone télévision témoin température temps tendance tension tentative terme
terrain terre territoire tête texte thème théorie tiers timbre tiroir titre titulaire toit tolérance tombe ton
total touche tourisme tournée tradition traduction train traitement trajet tranche transaction transfert
transformation transmission transport travail travaux trésorerie tribunal trimestre trou troupe tutelle type unité
univers université urgence usage usager usine utilisateur utilisation vacances valeur validation validité vendeur
vendredi vente ventre vérification vérité verre veille vie vieillesse ville vin violence visage visite vitesse vitre
voie voisin voiture voix vol volet volonté volume vote voyage vue zone

accéder accepter accompagner accorder acheter achever acquérir activer adapter adhérer administrer admettre
adopter adresser affecter afficher agir aider aimer ajouter ajuster alerter aller allumer améliorer amener analyser
annoncer annuler apercevoir apparaître appartenir appeler appliquer apporter apprendre approuver appuyer archiver
arrêter arriver assister associer assurer attacher atteindre attendre attribuer augmenter authentifier autoriser
avancer avertir avoir baisser bâtir battre bénéficier bloquer boire bouger brancher briser brûler cacher calculer
casser céder changer charger chercher chiffrer choisir citer classer cliquer clore clôturer coller combattre
commander commencer communiquer comparer compléter comporter composer comprendre compter concevoir conclure
conduire configurer confirmer connaître connecter conserver considérer consister constater constituer construire
consulter contacter contenir continuer contribuer contrôler convaincre convenir convertir copier correspondre
corriger couper courir coûter couvrir craindre créer croire cuire danser débloquer débrancher décider déclarer
décrire défendre définir déléguer demander démarrer démontrer dépanner dépasser dépendre déplacer déployer déposer
désactiver descendre désigner désinstaller dessiner détecter déterminer détruire devenir deviner devoir
diagnostiquer diffuser diminuer dire diriger discuter disparaître disposer distinguer distribuer diviser
documenter dominer donner dormir doubler douter durer échanger échapper échouer éclairer écouter écrire effacer
effectuer égarer élever éliminer embaucher emmener empêcher employer emporter emprunter encourager enlever
enregistrer enrôler entendre entraîner entrer entretenir envisager envoyer espérer essayer estimer établir
éteindre étendre être étudier évaluer éviter évoluer évoquer exagérer examiner exclure exécuter exercer exiger
exister expliquer exploiter exporter exposer exprimer fabriquer facturer faciliter faire falloir fermer figurer
filtrer finir fixer fonctionner fonder former fournir franchir frapper fuir gagner garantir garder gérer glisser
grandir guérir habiter hésiter ignorer imaginer importer imposer imprimer inclure indiquer informer initialiser
inscrire insister installer intégrer interdire intéresser interroger intervenir introduire inventer inviter jeter
joindre jouer juger laver lever libérer lier limiter lire livrer loger louer maintenir manger manquer marcher
marquer menacer mener mentionner mesurer mettre migrer modifier monter montrer mourir naître négliger nettoyer
nommer noter nourrir obéir obliger observer obtenir occuper offrir omettre opérer opposer ordonner organiser oser
oublier ouvrir paraître paramétrer pardonner parler partager participer partir parvenir passer payer peindre
pencher pénétrer penser percevoir perdre permettre persuader peser placer plaindre plaire planifier pleurer porter
poser posséder pousser pratiquer précéder préciser préférer prendre préparer présenter préserver prêter prévenir
prévoir prier procéder produire profiter programmer progresser projeter promettre proposer protéger prouver
provoquer publier quitter raconter ralentir ramener ranger rappeler rapporter rassembler rater recevoir rechercher
réclamer recommander recommencer reconnaître récupérer rédiger redémarrer réduire réfléchir refuser regarder régler
regretter réinitialiser rejeter rejoindre relancer relever remarquer rembourser remercier remettre remonter
remplacer remplir rencontrer rendre renforcer renommer renoncer renouveler rentrer renvoyer réparer répartir
répéter répondre reporter reposer reprendre représenter réserver résilier résister résoudre respecter ressembler
rester restaurer restreindre retenir retirer retourner retrouver réunir réussir révéler revenir rêver revoir rire
risquer rouler saisir satisfaire sauter sauvegarder sauver sécuriser sembler sentir séparer servir signaler signer
simplifier situer soigner sortir souffrir souhaiter soulever soumettre soutenir subir succéder suffire suggérer
suivre superviser supporter supposer supprimer surgir surprendre surveiller suspendre synchroniser taire
télécharger témoigner tendre tenir tenter terminer tester tirer tomber toucher tourner traduire trahir traiter
transférer transformer transmettre travailler traverser trembler tromper trouver tuer unir utiliser vaincre valider
valoir vendre venir vérifier verrouiller verser vider viser visiter vivre voir voler vouloir voyager
fait faite dit dite pris prise mis mise écrit écrite ouvert ouverte offert couvert permis admis compris produit
construit conduit détruit traduit inscrit décrit reçu reçue vu vue su pu dû lu cru bu venu venue tenu obtenu devenu
revenu maintenu prévu voulu connu paru disparu résolu dissous inclus exclu conclu éteint atteint peint joint
rejoint plaint craint né assis acquis requis suivi fini choisi réussi rempli eu fallu été est sont était étaient
sera seront serait fut ont avait avaient aura auront aurait va vont allait ira font faisait peut peuvent pouvait
pourra doit doivent devait devra veut veulent voulait voudra sait savent savait saura vient viennent venait
viendra prend prennent prenait prendra met mettent mettait disent disait voit voient voyait verra

ancien ancienne actuel annuel automatique autonome bas basse beau belle bon bonne bref brève calme capable central
certain chaud cher chère clair commun complet complète compatible complexe confidentiel conforme connu correct
court critique cruel dangereux définitif dernier dernière différent difficile direct disponible distant divers
double doux douce dur économique efficace égal électrique électronique énorme entier entière épais épaisse
essentiel étranger étrangère étroit évident exact excellent exceptionnel extérieur facile faible faux fausse
favorable fermé fier fière final financier fixe fort fou folle fragile frais fraîche franc franche froid futur
général gentil gentille global grave gros grosse habituel haut heureux heureuse historique humain identique
immédiat important impossible incorrect indépendant individuel industriel inférieur initial inquiet inquiète
intérieur interne international inutile jeune joli juridique large léger légère lent libre local logique long
longue lourd majeur malheureux manuel mauvais méchant meilleur mensuel mineur mobile moderne moindre moyen
national naturel naturelle nécessaire négatif net neuf neuve nombreux nombreuse normal nouveau nouvel nouvelle
nouveaux obligatoire officiel opérationnel ordinaire original pareil pareille particulier passif pauvre permanent
personnel petit petite physique plein politique populaire positif possible potentiel pratique précédent précis
premier première principal privé prochain proche profond propre provisoire public publique rapide rare récent
réel régional régulier relatif rouge sain sale sauf scolaire second secondaire secret secrète sensible sérieux
sérieuse seul simple social solide sombre spécial spécifique stable strict sûr supérieur supplémentaire tardif
technique temporaire total triste unique urgent utile valable varié vaste vert vide vieux vieille vieil vif vive
virtuel visible vrai actif active disponible accessible activé désactivé partagé synchronisé chiffré connecté
déconnecté bloqué verrouillé géré inscrit enrôlé hybride natif distant dédié mutualisé redondant prioritaire
bleu blanc blanche noir noire jaune violet orange gris grise marron brun rose clair foncé
zéro deux trois quatre cinq sept huit neuf onze douze treize quatorze quinze seize vingt trente quarante cinquante
soixante cent mille milliard deuxième troisième quatrième cinquième dixième centième quotidien hebdomadaire
mensuel trimestriel semestriel matinée après-midi soirée nuit week-end
français française anglais anglaise allemand allemande espagnol espagnole italien italienne chinois chinoise
japonais japonaise américain américaine britannique européen européenne africain africaine asiatique canadien
canadienne russe belge suisse portugais polonais suédois néerlandais hollandais grec grecque turc turque arabe
indien indienne marocain algérien tunisien
europe afrique asie amérique océanie antarctique

accueil administrateur annuaire antivirus application assistance astreinte authentification autorisation
basculement bascule bureautique câblage certificat chiffrement clavier commutateur compte configuration connecteur
console conteneur contrôleur correctif courriel cybersécurité déchiffrement déconnexion déploiement désinstallation
domaine enrôlement environnement équipement exploitation filaire flotte forêt habilitation hébergement hyperviseur
identifiant imprimante infogérance infogéreur informatique infrastructure inscription intégration interconnexion
journalisation licence locataire logiciel maquette matériel messagerie micrologiciel migration mise navigateur
ordinateur paramétrage paramètre parc pare-feu passerelle périphérique pilote plateforme portable poste
prestataire production progiciel raccourci recette redémarrage registre réplication réseau restauration routeur
ruche sans-fil sauvegarde script serveur session sous-réseau stockage stratégie supervision support surveillance
synchronisation tablette télécharger téléchargement téléphonie tenant ticket utilisateur verrouillage veille
virtualisation visioconférence webcam webinaire wifi chiffrer sécuriser authentifier superviser héberger
virtualiser automatiser externaliser internaliser mutualiser

le la les un une des du de au aux ce ces cet sa ses son ton tes ta mon mes ma nos notre vos votre leur qui que
quoi dont où ils elles nous vous on se lui y en par pas plus non oui ni ne rien tout tous faut avez avons
problème question objet sujet thème réponse demande remarque appareil mois fin éditeur durcissement jeton cible
ordre empreinte repli socle fiche fonctionnalité visibilité prérequis façon cas clic endroit avertissement requête
affectation fréquence duplication horloge masque trafic collecteur constructeur coercition relais personnalisation
logistique interrupteur pourcentage rythme gouvernance piège regroupement tuile estimation étiquette variante aplat
interruption réinstallation lancement découverte maître métadonnée exactitude exhaustivité éligibilité formule
grandeur provisionnement dizaine usure nettoyage optionnel bulle anneau appartenance nommage profondeur
transcription remédiation attaquant octet intégrité connectivité vigueur adéquation simulation filet diapositive
dette rationalisation fuseau présentateur protecteur planification visiteur résumé saisie étiquette minuscule
majuscule miniature encodage arbitrage bandeau renvoi comparatif chronologie cohérence puissance verbe outremer
binaire chiffrage recouvrement échéance bénéfice télémétrie récupération remplissage rentabilité dénominateur
plaque affirmation enchaînement nuance empoisonnement terminaison classification mécanique palette répartition
recoupement ciblage détecteur viabilité désactivation grille complexité marqueur balisage sélecteur
reproduction actualisation provenance utilitaire littérature investisseur réflexe doublon largeur arithmétique
cogestion généralisation fourchette ennui préalable reconfiguration parallélisation recréation contrepartie
granularité oubli reconstruction topologie encadrement interactif élévation hiérarchique coordonnées expéditeur
verrou interlocuteur tableur douzaine curseur intégralité friction randomisation stabilité noyau persistance
barrette chassis châssis suspension installeur anonymiseur jonction revendeur octets mégaoctet gigaoctet
kilooctet téraoctet clé cible point aperçu arrondi aléatoire bloquant cogéré contractuel décimal décisionnel
défendable différentiel dynamique effectif exhaustif externe fautif fiable gérable gratuit hétérogène illimité
imminent inconnu indésirable injoignable joignable inactif inchangé interrogeable isolé journalier lisible
légitime muet nominatif obsolète optionnel partiel périmé privilégié quasi restreint scriptable silencieux
sortant entrant stratégique tiers tierce transitoire transparent vierge cliquable absolu approfondi applicatif
anonyme brut clair concerné contraint centralisé différé durci encodé envisageable étendu exploitable
documentaire administratif hexadécimal indicatif ouvré présent prêt
suffire valoir tenir servir couvrir répondre apparaître recevoir garantir renvoyer reprendre revenir compter
justifier apprendre exiger échouer contredire sortir apparaître survivre déployer obtenir fournir montrer
remettre relire reconnaître résoudre choisir parler circuler rattacher croiser détailler détenir trouver découler
travailler expirer personnaliser dater finir laisser remonter désigner anonymiser déposer remplir disparaître
répondre lâcher écarter contraindre viser cibler basculer abandonner pointer établir naviguer annoncer revalider
déclencher collecter détailler éparpiller redistribuer vieillir repartir aboutir regrouper restreindre recompter
étiqueter corriger mémoriser masquer démasquer guillemet paralléliser varier bouger tomber alimenter centraliser
maîtriser isoler soumettre planter piloter composer atterrir fusionner déchiffrer renseigner trancher confier
dimensionner découper procurer republier empoisonner tendre fermer porter auditer engager déplier relancer
cogérer arrondir encoder dupliquer randomiser saturer stocker croiser surcharger prioriser hériter
pouvez peux puis puisse puissent pourrait pourraient pourrez sais sait savez voulez voudrais devez devrait
devraient ferait feraient fera ferez feront seraient serons serez sois soient soyez dira dirait faisons faites
venez viens connaissez connaît reconnaît reconnaissent apparaît disparaît apparaîtra paraît suffit suffisent
permet permettent promet remet transmet sert servent lus lue lues relu relues vus mis remis soumis transmis émis
couvre couvrent couvrant ouvre ouvrent ouvrait lisent lisez relisez écrivez écrivent décrivant produisent reçoit
reçoivent apprend survit sortent partent repartent déduit contredit contredisent résout tenait valent vaut rend
cesse signifie contenant nettoie négocie préconise prévenez finissez transmet ouvrez sélectionnez choisissez
obtenez répondez tomberez venait croit vient crois atteignent prolongent perçoit lancent cessent attendait
gouverne mentir parcourt
occurrence conditionnel explicite explicitement directement exactement localement gratuitement volontairement
différemment régulièrement nettement typiquement formellement silencieusement manifestement instantanément
indépendamment actuellement mieux pire jusqu quelqu combien dix ans arrière interdit suivant suivante suivants
ambigu confondu continu progression réunion réduit déroulant économisé classique revanche liaison fédération
facultatif ultérieur malveillant littéral cadrage optimisation extraction idée modifiable aligné illisible drapeau
insensible sigle significatif séparateur virgule normalisé crochet cumul fermeture incorporé diapo vocabulaire
volumineux arbitrer intercepter raffinement additionnel brèche satisfait levier gêner simulé rafraîchissement
licencié révocation inutilisé puce courbe cumulatif aligner vision restant obtention révision représentatif
vignette rivet cohérent totalité incomplet dispersé générateur raisonnable générique fictif atteignable
fonctionnel infructueux pertinent insuffisant restitution pilotage inférence compilation décodage rectification
souscription annexé résiduel compromission restrictif joker chevron omission investiguer forcer durcir
blanc noir vert gris rouge bleu jaune
`);

/* ---------------------------------------------------------------------------
   LES PRÉNOMS ET NOMS QUI SONT AUSSI DES MOTS — toujours des doutes.

   Ce n'est pas la liste des prénoms et des noms : c'est celle des collisions. Un prénom qui
   n'est pas un mot (« Karim ») n'en a pas besoin, il n'est dans aucun vocabulaire. Sont ici les
   prénoms et les noms de famille courants qu'un vocabulaire, ou l'une de ses formes, ferait
   taire : « Marie » (marié, marier), « Claire » (clair), « Clément » (clé + -ment), « Lance »
   (lancer), « James » (jam + -es), « Gates » (gate + -s), « Jordan » et « Chad » (des pays).
   Un nom absent d'ici n'est pas perdu pour autant s'il suit un prénom : voir doutes().
   --------------------------------------------------------------------------- */
const NOMS_GARDES = liste(`
marie marié claire clément clémence pierre olivier olive rose rosa violette marguerite capucine jade ambre perle
ange angèle angélique victoire constance prudence patience espérance aurore marine marin céleste désiré désirée
aimé aimée modeste honoré juste félicité germain sylvain martial fortuné sauveur pascal pascale noël noëlle
valentin valentine bienvenu prosper dominique gaël colombe blanche reine gaston océane rémi fabrice lance josé
gilles jean jeanne paul paule louis louise denis denise simon martin martine laurent laurence florence vincent
bernard richard thomas lucas nicolas mathieu matthieu julien thibault grégoire hilaire firmin

will bill mark grant rich jack frank gene guy art pat sue ray rob bob don dean drew earl hope faith grace joy iris
ivy holly daisy lily ruby pearl amber crystal dawn stone hunter miles victor sterling penny sandy rusty willow
cliff glen heath clay reed wade cole mason carter cooper tucker taylor parker porter ryder nick harry carol jay
robin jordan chad georgia brook brooke sage destiny harmony melody trinity charity mercy verity honor liberty
justice precious angel bliss blossom poppy violet hazel jasmine heather laurel myrtle fern flora ginger candy
brandy cherry honey raven wren jasper ash rowan archer fletcher james charles pete peter matt max lee joyce

petit petite blanc leblanc brun lebrun roux leroux lenoir berger boucher boulanger marchand charpentier meunier
mercier fontaine chevalier moulin roche rocher renard baron breton cousin léger leger bonnet poulain gay
carré colin lefort lebon picard normand lombard bourgeois poirier pommier vallée rivière collet duc leduc comte
lecomte maréchal cordier tisserand pelletier couturier pasteur gaillard champion chauvin clerc cuisinier
forestier rossignol sauvage vacher verdier vigneron bouvier granger jardinier bonhomme lamour fournier garnier
legrand legros joly lebeau ledoux lesage lefranc hardy lallemand langlois chartier charbonnier potier tailleur
moine lemoine ferrier marchal lacroix fleury rousseau lemaire boyer guerrier mallet bailly prévost caron dupuis
carpentier vasseur lefèvre lefebvre faure fabre royer roy rey morel dumont dufour dumas vidal perrin colette laine pons

smith baker miller cook wood woods hill hills young bell ward turner price lane fisher walker webb wells hall
wright clark clarke ford lord marsh moss nash payne rice shaw banks bishop bond brooks burns chambers church
gardner knight marshall mills newman noble palmer rivers sands spencer steele summers thorn waters gates butler
carpenter chandler curry dyer fuller graves hart hayes hood horn hunt mann marks monk moore oliver pierce pope
potter powers savage sharpe shepherd slater stewart stokes stout tanner thatcher tyler underwood warren weaver
webster wheeler whitehead wilde winters wolfe abbott bacon bailey barber barker barnes bates beck booth bowman
bush coleman collier freeman goodman holland kidd locke lovell meadows merchant moody paine parrish pitt poole
prior proctor rowe skinner spicer squire steward warner watt watts browning harding manning fleming golding
hastings jennings billings cummings brown white green gray black long west peters sanders morales frances
`);

/* Les pays, dans les deux langues, tels que le navigateur les nomme. Un seul mot : « Chine »,
   « Allemagne », « Canada ». Les noms en plusieurs mots (« United States », « Royaume-Uni ») sont
   faits de mots courants, et le reste des listes s'en charge. */
const PAYS = (() => {
  const pays = new Set();
  let langues;
  try {
    langues = ['fr', 'en'].map((l) => new Intl.DisplayNames([l], { type: 'region', fallback: 'none' }));
  } catch {
    return pays;
  }
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (const a of A) {
    for (const b of A) {
      for (const n of langues) {
        let nom;
        try { nom = n.of(a + b); } catch { continue; }
        if (nom && /^[\p{L}\p{M}]{3,}$/u.test(nom)) pays.add(cle(nom));
      }
    }
  }
  return pays;
})();

/* LES FORMES D'UN MOT AUTOUR DE SA FORME DE BASE : [terminaison, ce qui la remplace]. Chacune
   s'essaie sur le mot, puis sur le mot privé de son s ou de son x final, avec et sans son
   préfixe ; une base de moins de trois lettres ne compte pas — « Inès » ne devient pas « in ».
   Chaque règle peut faire taire un nom qui lui ressemble (« Peter » → « pet ») : c'est à cela
   que sert NOMS_GARDES, et tests/anonymizer.test.ts en garde une liste. */
const FORMES = [
  // les pluriels
  [/ies$/, 'y'], [/es$/, ''], [/aux$/, 'al'], [/aux$/, 'ail'],
  // l'anglais : participes, gérondifs, comparatifs, adverbes — « mapped », « logging », « newest »
  [/ied$/, 'y'], [/ed$/, ''], [/ed$/, 'e'], [/([^aeiou])\1(?:ed|ing|er|est)$/, '$1'], [/ing$/, ''], [/ing$/, 'e'],
  [/ier$/, 'y'], [/iest$/, 'y'], [/er$/, ''], [/est$/, ''], [/ically$/, 'ic'], [/ily$/, 'y'], [/ly$/, ''],
  [/ness$/, ''], [/able$/, ''], [/able$/, 'e'], [/less$/, ''], [/ful$/, ''],
  // « location » s'écrit ici « locate » : tests/anonymizer.test.ts refuse ce mot dans le code de l'outil
  [/ation$/, 'ate'],
  // le français : participes, féminins, adverbes — « synchronisées », « générale », « première »
  [/ees?$/, 'er'], [/es$/, 'er'], [/e$/, 'er'], [/e$/, ''], [/eres?$/, 'er'], [/ment$/, ''], [/ement$/, 'er'],
  [/trices?$/, 'teur'], [/euses?$/, 'eur'], [/euses?$/, 'eux'], [/ives?$/, 'if'], [/elles?$/, 'el'],
  [/ennes?$/, 'en'], [/onnes?$/, 'on'], [/ettes?$/, 'et'], [/i(?:e|s|es)?$/, 'ir'], [/u(?:e|s|es)?$/, 're'],
  [/ement$/, ''],
  // le français : ce que les verbes deviennent conjugués — « contient », « vérifiez », « laissait »
  [/ent$/, 'er'], [/ent$/, 're'], [/iennent$/, 'enir'], [/ient$/, 'enir'], [/issent$/, 'ir'], [/it$/, 'ir'],
  [/ez$/, 'er'], [/ons$/, 'er'], [/(?:ait|aient|ais)$/, 'er'], [/(?:era|erait|eront|eraient)$/, 'er'],
  [/(?:ira|irait|iront)$/, 'ir'], [/ant$/, 'er'], [/issant$/, 'ir'],
];
/* Un préfixe devant au moins quatre lettres : « uninstall », « rebuild », « désinstaller ». */
const PREFIXE = /^(?:un|re|pre|de|des|dis|non|sub|sous|sur|co|auto|multi|inter|over|under|mis|out)(?=[a-z]{4,})/;

/** Les langues d'un mot (déjà passé par cle()) : { fr, en }, ou null s'il n'est d'aucune. */
function langues(w) {
  const bases = new Set([w]);
  const racines = new Set([w, w.replace(PREFIXE, '')]);
  for (const b of new Set([...racines].flatMap((r) => [r, r.replace(/[sx]$/, '')]))) {
    if (b.length >= 3) bases.add(b);
    for (const [rx, rep] of FORMES) {
      if (!rx.test(b)) continue;
      const c = b.replace(rx, rep);
      if (c.length >= 3) bases.add(c);
    }
  }
  let fr = false;
  let en = false;
  for (const b of bases) {
    if (FR.has(b)) fr = true;
    if (EN.has(b)) en = true;
  }
  return fr || en ? { fr, en } : null;
}

/**
 * Un mot du vocabulaire courant ? 'fr' (français seulement), 'en' (anglais seulement), 'fr+en',
 * 'pays' — ou null : un mot inconnu, ou un prénom ou un nom de famille qui reste un doute.
 * La casse et les accents ne comptent pas : « Problème », « PROBLEME » et « probleme » se valent.
 */
export function motCourant(mot) {
  const w = cle(mot);
  if (NOMS_GARDES.has(w)) return null;
  if (PAYS.has(w)) return 'pays';
  const l = langues(w);
  if (!l) return null;
  return l.fr && l.en ? 'fr+en' : l.fr ? 'fr' : 'en';
}
