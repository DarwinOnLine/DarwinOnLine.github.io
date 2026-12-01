# Je ne code plus, je tranche

*Ou comment mon métier a changé de nom sans changer de titre.*

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/hero.webp"
  alt="La Cité de la peur : « Chérie, ça va trancher » (capture du film d'Alain Berbérian, 1994)" width="800" height="353" style="max-width: 100%;" loading="eager" />
</figure>

Ces derniers mois, j'ai pas trop pris le temps d'écrire ici. Sur le papier, mon intitulé reste **Développeur**. Le même donc, mais sacré nom d'une pipe, j'ai jamais eu autant l'impression de faire un métier aussi différent. Je ne code plus, ou quasi plus. Je tranche.

Alors, **Bismillah c'est les ténèbres** comme on dit aujourd'hui ? Du tout.

> **Disclaimer** : ce blog est personnel : j'y partage ma façon de travailler et ma vision du métier. Ce que j'écris ici n'engage que moi, et en rien mon employeur.

Avant : j'ouvrais mon éditeur, je codais, je testais (oui oui les tests écrits avant mais t'as compris), je commitais, je poussais.

Maintenant : j'ouvre une session Claude d'orchestration, elle lit un fichier de reprise, elle regarde où en est le taf, je **tranche** (mon nouveau mot préf vu que je l'utilise sans arrêt maintenant) 2-3 décisions, je lance des sessions « de lot », je réponds à des questions de cadrage, je valide encore des décisions, parfois je me fends d'un paragraphe explicatif.
Je corrige très peu de code à la main, j'audite différemment. Et je livre plusieurs fois par jour.

Ça ressemble à un discours bullshitor 3000 ? Bah je sais pas, mais te barre pas, parce que je vais t'expliquer comment je bosse, il y a rien de magique. Voyons pourquoi mon métier a changé de nom sans changer de titre, et ce que veut dire « trancher » quand on travaille avec des agents.

## Le contexte, en une phrase

Quand on me demande « Alors, tu fais quoi en ce moment ? », au début j'étais pas hyper à l'aise parce que la réponse c'est :

> Je construis un logiciel avec des agents IA qui font l'essentiel du travail, et moi qui pilote. Je cadre tout et le code suit des process stricts.

Voilà. 

Pourquoi pas à l'aise ? Parce que dans cette phrase, je dis littéralement que l'IA code à ma place. Et c'est vrai. Mais bon je dis aussi que je décide et que je cadre. C'est ça qui est important, il est là mon métier maintenant.

## Je suis le goulot

L'erreur première quand on pense « je travaille avec l'IA », c'est qu'on imagine que lancer plusieurs sessions en parallèle, c'est diviser son temps par deux, par trois, par dix. C'est exactement [la loi de Brooks](https://fr.wikipedia.org/wiki/Loi_de_Brooks) et la citation apocryphe attribuée à Wernher von Braun qui l'accompagne souvent :

> Les logiciels plantent car ils se basent sur la théorie qu’avec neuf femmes enceintes vous pouvez avoir un bébé en un mois.

Et spoiler, en pratique : non. Mon temps se perd en **interruptions**, les miennes. Chaque session finit tôt ou tard par poser une question, attendre un GO, demander un test d'écran pour valider un comportement, ce que seul un humain peut faire.

Le chemin critique passe par moi. Le goulot, c'est moi.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/le-goulot-cest-moi.webp"
  alt="Jean-Luc Mélenchon : « Le goulot, c'est moi ! »" width="360" height="186" style="max-width: min(360px, 100%);" loading="lazy" />
</figure>

Alors mon travail est devenu une affaire de **débit de décisions** : poser des questions fermées, avec une
recommandation en premier et la conséquence de chaque option. Une session qui m'écrit un roman et me demande « alors, t'en penses quoi ? » me coûte dix fois plus qu'une qui me demande « A, B ou C, et voilà pourquoi je te recommande A ».

Le vrai gain du parallélisme réside dans le fait que pendant que je teste à la main l'écran de la session 1, la session 2 avance. **Un créneau de test manuel devient du temps utile pour les autres.**

## Orchestrer, ça veut dire quoi concrètement

Plusieurs sessions tournent en même temps, chacune avec son propre espace de travail isolé. C'est une règle d'hygiène, exactement comme dans le monde d'avant quand tu bossais à trois sur un projet, c'était chacun sa branche, chacun son poste, et personne qui touche à la branche dev / main autrement que pour merger.

Ce qui sérialise le travail, c'est la mutation de l'arbre. Et donc c'est là que je vais te parler des worktrees.

### Un worktree, c'est quoi ?

Normalement, un dépôt Git, c'est **un dossier de travail**, et un seul : quand tu changes de branche avec `git checkout`, ce sont tes fichiers qui changent en basculant sur cette branche. Impossible d'avoir deux branches ouvertes en même temps sans cloner le dépôt une seconde fois. Pas fou.

Le **worktree** (`git worktree add ../mon-lot -b ma-branche`) règle ça : c'est un **second dossier de travail**, rattaché au même dépôt. Chaque worktree a ses propres fichiers, son propre index (la zone de préparation du commit) et sa propre branche, mais tous **partagent le même historique** (le dossier `.git`).
C'est ça la différence avec un nouveau clone du dépôt : pas de téléchargement en double, et un commit fait dans un worktree est immédiatement visible depuis les autres, sans devoir faire un fetch.

Petit garde-fou utile à garder en tête : Git refuse de sortir la *même* branche dans deux worktrees à la fois. Mais moi c'est exactement la contrainte dont j'ai besoin quand plusieurs agents travaillent en parallèle.

Commandes à retenir : `git worktree add` (créer), `git worktree list` (lister), `git worktree remove` (nettoyer). Et t'es le roi du Git avec ça.

On va pas diverger plus longtemps, donc si t'as envie de creuser, voici la doc : <https://git-scm.com/docs/git-worktree>.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/worktree.webp"
  alt="Loki sur son trône, entouré des branches du multivers : « One timeline per agent that's the multiverse » (image de la série Loki, saison 2, Marvel Studios)" width="800" height="400" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>`git worktree add`, version TVA.</figcaption>
</figure>

Revenons donc à mon orchestration. Dans mon quotidien, chaque session IA reçoit **son** worktree et sa branche. Comme ça elles ne se marchent pas sur les pieds, et quand un lot est prêt, l'orchestration fusionne sa branche dans l'espace principal, qui ne fait que recevoir des merges.

Comme avant en fait ? Ben ouais.

Il y a des rôles, comme dans une cuisine :

- **moi**, qui décide, pilote, joue les tests d'écran et lance les revues (code et sécurité) les plus sensibles. Je suis le chef.
- **une session d'orchestration**, qui consolide, fusionne, tient la file des décisions en attente et réécrit le journal. C'est mon second.
- **des sessions de lot**, qui font le travail, chacune dans son coin. Ce sont les chefs de partie.
- **des sous-agents de revue**, lancés à froid, sans le contexte de ceux qui ont écrit le code. Les commis quoi.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/etchebest-cauchemar-en-cuisine.webp"
  alt="Philippe Etchebest goûtant un dessert dans Cauchemar en cuisine (M6), sous-titré : « Un truc comme ça, ma chienne en fait un tous les matins dans la pelouse. »" width="589" height="334" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>« Tout est vert », qu'il m'a dit.</figcaption>
</figure>

Et un rituel : le **journal de reprise**. Il est réécrit en fin de journée par l'orchestration, et les documents d'avancement sont régénérés en continu, à chaque commit. Dès que je relance la machine, c'est la première chose que l'orchestration lit, ou plutôt son début et ses dernières entrées : il y a des milliers de lignes, tout lire en entier est vain. Il rappelle l'objectif du moment, ce qui est décidé, ce qui est écarté, et surtout *pourquoi*. Les chiffres vivent ailleurs, tenus à part et générés en continu. Ici, je trace mes décisions. Enfin, l'IA les trace :)

## Le workflow : un pipeline à la carte, pas une usine

Pour faire avancer tout ça, il me faut quelques outils, sinon je repars à 0 chaque jour. C'est pourquoi je m'appuie sur un workflow de dev : un petit ensemble de skills qu'on enchaîne selon l'intention : spécifier, construire le back, construire le front, faire de la QA, relire du code, relire la sécurité, expédier. Un routeur lit ce que je veux faire, **annonce la séquence avant d'agir**, puis joue phase par phase, et à chaque frontière il me demande : valider, corriger, relancer, ou stop.

Le principe reste toujours le même : **l'IA propose et fait, l'humain décide**. Rien n'est jamais mergé tout seul.

### Un skill, c'est quoi ?

T'es peut-être pas familier avec le concept de skill, et je vais employer le mot souvent, alors au cas où tu sois ma maman : explicitons-le. Un **skill**, c'est comme **un mode d'emploi que Claude Code charge quand il en a besoin**. Concrètement, imagine que je lui demande d'accomplir une tâche bien précise : en partant de 0, je devrais redonner du contexte, des instructions, des mises en garde. Et comme je suis un dév, ben ayons un réflexe de dév : je les écris une bonne fois pour toutes, dans un dossier avec un fichier `SKILL.md` : un petit en-tête (un nom, une `description`) puis des instructions en Markdown, éventuellement accompagnées de scripts. Du texte, versionné dans Git comme le reste. Un genre de fonction, mais en langage naturel.

Deux façons de le lancer : tu tapes `/nom-du-skill`, ou Claude le charge tout seul quand la `description` colle à ta demande. C'est ça la différence avec le fichier `CLAUDE.md` : lui est **toujours** dans le contexte, le contenu d'un skill n'y entre que quand il sert. Les consignes permanentes vont dans le premier, les procédures dans les seconds.

Pour moi, c'est la brique de base du workflow : une phase = un skill (spécifier, construire, relire, livrer…). Si t'as aussi envie de creuser, la doc est là : <https://code.claude.com/docs/fr/skills>.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/i-know-kung-fu.webp"
  alt="Neo dans Matrix, juste après le téléchargement : « I know kung fu »" width="625" height="344" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Ceinture noire en 40 lignes de Markdown.</figcaption>
</figure>

Revenons au pipeline. Pour ça j'ai deux concepts importants :

1. **La surface.** Une « surface », c'est ce qu'on commite et que quelqu'un doit faire tourner avant de l'accepter. Vois ça comme une « partie » d'un lot qu'on doit réaliser. Le livrable de fin de surface, c'est une revue, un plan de test manuel et un GO. Il est dû *avant la surface suivante*, pas à la fin du lot.
Quand j'étais à l'école, la blague en TP c'était « c'est OK si ça compile », ben là mon nouveau slogan c'est : **« vert ne veut pas dire livré »**. Pourquoi je te dis ça ? Parce qu'on raisonne par « portes », une surface = une porte, tu enchaînes ainsi les portes pour sortir du bâtiment et dire « J'ai livré le lot ». Pourquoi : une grosse passe de revue unique à la fin d'un chantier, c'est la promesse de finalement en faire plusieurs, parce que tu trouves des erreurs et des trous de sécurité, et que chaque réparation te recoûte une passe partielle. Une porte par surface, c'est la sérénité d'arriver à la dernière en sachant que t'as déjà validé toutes les précédentes.

2. **Le piège du nom.** Deux portes mènent à une revue : la commande intégrée de Claude Code, et un skill maison qui l'enrobe. Les deux font tourner la même relecture. Mais seul le skill laisse une trace dans le fil rouge de la fonctionnalité : date, commit relu, périmètre, verdict, findings. Au moment de livrer, un contrôle automatique lit ces traces et refuse la demande de fusion si l'une manque, ou est périmée, ou laisse un trou dans la chaîne de relecture. Taper la commande intégrée à la main, c'est donc faire la revue sans pouvoir le prouver. La règle : on entre par le skill, l'intégrée n'est que le moteur. C'est ma garantie du « c'est relu » lisible par une machine, et ça évite d'avoir à me croire sur parole trois semaines plus tard.

Tout ça ne s'est pas fait en une fois, au début j'ai eu de beaux couacs. Par exemple sur un lot où, sur six passes de revue, quatre n'avaient rien *exécuté* (environnement absent, impossible de monter une stack concurrente). Leur rapport était de la lecture, présentée comme une revue. La sixième, la seule à lancer vraiment les tests, l'analyse statique et des mutations, a trouvé le problème que les cinq autres avaient raté. Depuis, **la demande de revue nomme l'acte** : lire, ou exécuter. 

Un agent qui te dit « tout est bon » sans avoir rien lancé te dit surtout qu'il ne sait pas. Ne crois jamais ton IA sur parole, demande-lui des preuves.

Comme dans la vraie vie ? Ben ouais aussi.

## Les convois : un build pour tous

Au début, quand le projet était encore un p'tit gars, chaque lot de travail jouait son propre build complet. Plusieurs lots prêts, plusieurs builds identiques qui retestaient les mêmes choses. Gâchis de temps machine, mais surtout de **temps de mon attention**, à surveiller des voyants au vert.
Mais je laissais faire, parce qu'un build complet c'était quelques secondes, au plus quelques minutes, donc ça allait. Chaque lot faisait sa vie et c'était bien.

Puis le build s'est mis à durer nettement plus longtemps. Parce qu'il y a beaucoup de code, beaucoup de tests. L'exigence de qualité se fait à ce prix. Donc ce que je tolérais 3 fois par lot est devenu plus compliqué à gérer.

D'où le **convoi** : tous les lots prêts sont fusionnés dans une branche jetable, et **un seul** build complet tourne dessus, avant le push. Pendant ce temps, chaque lot se contente de tests ciblés. Tout ce que la CI vérifie y est rejoué, dans la même liste, ajoutée le jour même quand on ajoute un job.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/thomas-le-train.webp"
  alt="Thomas le petit train (Thomas &amp; Friends, Mattel), avec « Thomas » barré et remplacé par « Claude » : « He's a really useful engine »" width="800" height="450" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Le convoi de 17h42 à destination de la prod est annoncé avec un léger retard (un build).</figcaption>
</figure>

Là tu te dis que le vocabulaire a viré à la logistique, en vrai c'est Claude qui a proposé le terme « convoi » quand je l'ai un peu challengé sur des solutions, et comme j'aime bien les trains, c'est resté. Et comme on a un train en gare, bah j'ai mis en place un petit [mod](https://code.claude.com/docs/fr/plugins/mods/overview) pour avoir un panneau d'affichage pour voir en orchestration où en sont les lots mais aussi un convoi en cours. Le suivi du convoi y passe exclusivement, affiche l'avancement et le verdict de chaque étape. Ce panneau ne regarde pas le build en direct : il **lit un état écrit par le script du convoi** (les preuves, toujours les preuves !). Ça évite le scénario catastrophe du build lancé à la main, hors du script, sans pouvoir mesurer que tout va bien avant le go du merge.

Ça donne une règle : **la trace ne vaut que si la seule façon de produire le fait est aussi la seule façon de produire sa trace.** Pour le convoi, elle s'applique à la lettre : le script exécute le build et écrit l'état, du même geste. Pour la revue de code, c'est plus nuancé, j'y reviens plus bas.

## La session autonome : avancer sans moi, sans décider à ma place

Je l'ai dit, les sessions parallèles ont un défaut : elles s'arrêtent dès qu'elles ont besoin de moi. Si je pars en réunion, les lots font la queue sagement devant mon bureau.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/gaston-courrier-en-retard.webp"
  alt="Gaston Lagaffe (BD de Franquin, éditions Dupuis) : Fantasio montre à Gaston la montagne de courrier en retard accumulée sur son bureau" width="600" height="377" style="max-width: min(500px, 100%);" loading="lazy" />
  <figcaption>Retour de réunion, 15h.</figcaption>
</figure>

D'où la **session autonome**, un skill que l'orchestration joue à ma demande quand je m'absente.

**La loi de fer : l'autonomie porte sur l'attente, la décision reste à moi.** Ça, ça change pas. Pendant mon absence, rien de ce que je décide d'ordinaire n'est fait à ma place : ni arbitrage, ni GO, ni test d'écran, ni commit sensible. Mais là : personne n'attend. Les lots avancent sur ce qui ne dépend pas de moi, et le reste va dans une file.
Même une « hypothèse prudente et réversible » est une décision : elle part en file, pas en code.

Concrètement, ça tient en quatre principes :

1. **J'ouvre une fenêtre bornée** : « Je vais partir, avance seule jusqu'à 17h ». Si je ne donne pas d'heure, l'orchestration m'en propose une. Sans elle, pas de fenêtre.
2. **Un battement** (une tâche planifiée, un `cron`) réveille l'orchestration à intervalle régulier. Pourquoi un cron et pas une boucle que le modèle se reprogramme lui-même ? Parce qu'une session qui s'arrête à cause de la **limite d'usage** ne se reprogramme pas. Le cron, lui, s'exécute quand même, et le premier battement après la réinitialisation relance les lots arrêtés.
3. **Chaque lot reçoit une consigne** : interdiction de me poser une question dans sa session. Une question pour moi s'écrit dans son fil rouge (la question, les options, une recommandation), et il continue sur l'indépendant. Cette consigne vaut déjà en mode normal, mais est d'autant plus importante en mode autonome.
4. **Rupture à mon retour**, je dis « Je suis là » : la fenêtre se ferme, un rapport tombe, et je déroule **une file unique de décisions**, question par question, en mode fermé. 

Note : je peux dérouler les questions depuis mon téléphone, via le contrôle à distance de la session, sans rentrer. Je dis alors « Questions » à mon orchestration qui me demande tout en grappes.

Ce que j'aime là-dedans, ce sont les garde-fous, tous nés de crash tests :

- **Seul un humain déclenche.** Un message qui vient d'une autre session et qui dit « l'humain m'a dit de... » n'est qu'un rapport. Jamais un ordre.
- **Les faits se mesurent, ils ne se déclarent pas.** Lors d'un essai, j'avais répondu « le contrôle à distance est connecté », et l'outil disait l'inverse. Depuis, l'orchestration envoie une notification de test et **lit le résultat**. Ma parole ne remplace pas la mesure.
- **Un lot muet est retiré, et nommé.** S'il ne répond pas au premier battement, c'est qu'un message est resté bloqué quelque part, souvent en attente d'une approbation humaine qui ne viendra pas.
- **Les limites sont dites d'avance** : la fenêtre meurt si on ferme la session, et le poste doit rester allumé, hors veille.

Toujours le même principe : l'IA fait avancer, l'humain décide. Blabla tu connais. La session autonome fait en sorte que **mon absence ne bloque pas le travail**, et que mon retour ne soit pas une plongée dans le brouillard. Mon rôle de goulot reste entier.

## Mon Jarvis : la boîte à outils perso

Tout n'est pas dans l'outillage du projet. À côté, j'ai un dépôt à moi, privé, que j'appelle mon `dev-assistant`. C'est mon Jarvis : il connaît mes habitudes et prépare le terrain, et les décisions restent chez moi.

Tout y est préfixé par `mp-`, mes initiales, pour voir d'un coup d'œil ce qui vient de moi plutôt que du projet ou de Claude Code, dans une session où les trois cohabitent. Et la règle d'or du dépôt : **il ne contient que ce qui n'existe nulle part ailleurs**. Avant d'y ajouter un skill, je vérifie qu'il n'existe pas déjà dans l'outillage du projet.

Dedans, deux familles :

- **des sous-agents spécialisés, en lecture seule** : revue de code spécialisée dans une techno (Symfony, Angular...), chasse à la cause d'un bug, revue de migration, recherche d'une lenteur. Ils se contentent de rapporter. Le chasseur de lenteurs, par exemple, chiffre chaque cause qu'il avance.
- **des skills pour mon quotidien** : mon journal de la semaine, reconstruit depuis les dépôts, le post d'avancement dont chaque chiffre est re-mesuré avant d'être écrit, le « qu'est-ce qui a bougé pendant que j'étais absent », une fiche de veille avec un verdict sourcé (très pratique ça).

Tu remarques le point commun ? **Tout part de preuves.** Mon journal se lit dans les dépôts, mes chiffres se relèvent avant d'être écrits. C'est le même principe que la trace de revue, appliqué à moi-même.

Et c'est un bac à sable : j'y teste des idées, je garde ce qui marche, je jette le reste. Ce qui ne sert qu'à moi reste chez moi.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/hippopotames-bien-gardes.webp"
  alt="Gérard Darmon dans Astérix et Obélix : Mission Cléopâtre (film d'Alain Chabat, 2002), sous-titré : « Chacun chez soi et les hippopotames seront bien gardés ! »" width="800" height="340" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>Mon Jarvis, quand je lui confie un skill.</figcaption>
</figure>

## La doc est devenue ma base de connaissance

Début octobre, j'ai fait [Volcamp](https://www.volcamp.io), et un des talks était intitulé **La documentation, ce nouveau langage de programmation**. Ça a été une validation de ce que je faisais depuis plusieurs mois de mon côté. J'ai mesuré sur mon projet courant : **la majorité de mes commits sont
de la documentation**. Des fiches, des décisions, des comptes rendus, des plans de test.

Ce que je produis là, c'est la **base de connaissance du projet**. Elle s'étoffe commit après commit : ce qu'on a décidé, pourquoi, ce qu'on a écarté, ce qu'il reste à faire. Elle me sert à **garder le cap sans m'égarer**.

Diverger, c'est le risque normal d'un travail en parallèle. Chaque session d'agent, prise seule, est raisonnable. Mises bout à bout sans référentiel commun, elles dérivent : un nom ici, une règle là, un choix déjà écarté qui revient par la fenêtre (saleté). La base est le point fixe. Quand une session propose quelque chose, on le confronte à ce qui est décidé. Quand je tranche, ça s'écrit, et une question tranchée reste tranchée. Couic.

Une majorité de commits de doc, ça te paraît énorme ? Moi aussi, au début. Mais regarde le mécanisme :

- un agent n'a **que ce qui est écrit**. C'est pas ton collègue Régis que tu croises dans le couloir ou à la machine à café, tu vas pas passer ton temps à lui dire « tu te souviens, on en avait parlé il y a 2-3 semaines, mais si ». Si ce n'est pas dans le dépôt, ça n'existera pas pour la session suivante. Le cadrage doit être fini avant qu'on déroule du code
- la doc cible (ce qu'on construit) est séparée de la matière d'archive (ce qui existait). Ça, c'est un peu spécifique à mon projet, mais le principe se tient : interdit de « corriger » un vieux document daté : le corriger, c'est réécrire l'histoire, et en informatique comme ailleurs c'est toujours une idée qui refoule du goulot, donc non, on écrit dans le bon livrable : celui qui prépare l'avenir
- les décisions sont **numérotées et tracées**, avec leur motif. La règle reste dans le fichier de consignes, le motif est rangé ailleurs, jamais l'inverse : une notion employée sans être définie se fait réinterpréter à la baisse
- les documents dérivés (l'avancement, par exemple) ne s'écrivent pas : ils se **régénèrent**, dans le même commit que le code

Le revers de tout ça : tu te retrouves avec un fichier de consignes obèse, un monstre chargé en entier à chaque session. Je passe un temps fou à le faire maigrir, à sortir les motifs.

**La doc, ça se jardine.** Sans ça, elle te mange le contexte, et l'IA finit par oublier la moitié de ce qu'elle lit.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/honest-work.webp"
  alt="Un fermier souriant devant son champ : « It ain't much, but it's honest work »" width="600" height="399" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>Désherber son fichier de consignes.</figcaption>
</figure>

## Les accords : ce qui tient, c'est ce qui est outillé

Projet après projet, j'ai posé une vingtaine d'accords de fonctionnement, par capitalisation. Souvent ça faisait suite à un incident tracé. Le préambule dit à peu près ceci : *sur le projet d'avant, tout ce qui était resté à l'état de « on est d'accord » a été oublié. Ce qui a tenu vivait dans un template, une checklist ou un statut obligatoire.*

Par exemple : **une boucle de revue s'arrête sur un critère, pas sur la fatigue.** Trois passes dont le bloquant est causé par le correctif précédent : retour au plan. Trois bloquants indépendants : on borne, on livre. C'est de l'hygiène de décision, et c'est un luxe d'avoir quelque chose d'écrit pour l'appliquer à 18h (sinon à 3h du mat t'es encore à pleurer auprès de Claude pour terminer ce foutu lot).

Un autre : **mesurer ce qu'un geste va atteindre avant de le jouer.** Certaines commandes ont un nom inoffensif et un périmètre qui ne se lit nulle part dans l'invocation. L'agent les tape sans pression et te fait des dingueries si tu fais pas attention.

## Ce que ça me coûte

Bon il est cool mon article de yes man qui te dit que tout se déroule sans accroc ? C'est parce que jusqu'ici je n'ai raconté que le bon côté. Maintenant on va parler friction un peu, et ce que j'ai appris en cherchant à me contredire.

Pour cet article, j'ai fait faire l'introspection de plusieurs métriques par Claude, donc je te préviens, va y avoir du chiffre et de la remise en contexte, je vais te poser ça comme ça.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/we-need-to-talk.webp"
  alt="Un chat gris au regard sévère, sous-titré : « We need to talk »" width="511" height="391" style="max-width: min(400px, 100%);" loading="lazy" />
  <figcaption>Fini de rire : place aux chiffres.</figcaption>
</figure>

### Tracer n'est pas prouver

Je me répétais **« Tout est tracé, donc tout est prouvé »**. Puis j'ai fini par aller voir, et mon propre script de contrôle m'avait devancé : il dit dans son en-tête qu'il empêche d'oublier, de périmer et de trouer, pas de mentir. Il vérifie qu'une revue a eu lieu, sur ce code, sans trou dans la chaîne. Il ne sait pas si quelqu'un a exécuté quoi que ce soit.

Et en fait je mélangeais deux régimes :

- **la preuve** : tests, build, état du convoi. Un script exécute et écrit, le fait et sa trace sortent du même geste
- **l'attestation** : revue de code, revue de sécurité. Un agent juge, écrit sa trace, et le système en vérifie la forme

Mon lot aux six passes de revue dont je te parlais plus haut le montre bien : cinq passes de lecture ont raté un défaut, et la seule qui exécutait l'a trouvé. Six agents de la même famille de modèles : un contexte frais isole le contexte, il ne change pas l'angle mort. Ce qui a cassé la corrélation, c'est la confrontation au réel.

Oui comme dans la vraie vie, oui.

Je me suis amusé à faire chercher dans mes historiques si un relecteur avait déjà affirmé avoir exécuté sans l'avoir fait. Sur plusieurs centaines de sous-agents de relecture et de QA, aucun cas. Mes historiques ne remontent qu'à un mois, mais la matière est suffisante pour en juger. Beaucoup d'aveux, en revanche (les agents disent « lu, je ne l'ai pas exécuté »). Les fausses affirmations que j'ai trouvées venaient des auteurs du code et de l'orchestration, rattrapées par des relecteurs frais. Et c'est tout l'intérêt, car ce qui protège, c'est bien cette séparation des rôles, bien plus que la trace.

Ma formule corrigée : **La trace garantit que le jugement a eu lieu. Seule l'exécution prouve quelque chose.**

### Ce que je valide vite

Toujours d'après mon petit rapport, je suis la recommandation de mes agents environ neuf fois sur dix, sur des milliers de questions depuis un mois. J'avais parié à peu près ça, parce que j'en suis conscient. Ça ne veut pas dire que je ne lis pas : je lis, et très souvent. Mais deux familles de questions expliquent l'essentiel. D'abord les demandes de GO ou de commit, que j'accepte quasi tout le temps : ce sont des validations de comportement, le travail de décision a eu lieu avant. Ensuite l'analyse de l'agent, qui est très souvent bonne : je la lis, je la trouve juste, je l'accepte. Quand ce n'est pas le cas, je ne me contente pas de choisir une autre option : je réponds en texte libre pour préciser ou pour ouvrir la discussion, c'est le cas pour environ une question sur vingt.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/bruce-tout-puissant.webp"
  alt="Jim Carrey dans Bruce tout-puissant (film de Tom Shadyac, 2003) : il tape sur son clavier d'une main, l'autre main levée, pour valider les prières" width="480" height="272" style="max-width: min(480px, 100%);" loading="lazy" />
  <figcaption>Moi, devant la file de décisions, à neuf sur dix d'acceptation.</figcaption>
</figure>

Mon vrai travail se trouve dans le dixième restant. Le reste est du tampon utile, parce qu'il prolonge une décision que j'ai comprise. Le piège connu, c'est le GO réflexe, celui qu'on donne par habitude, comme on merge parfois une PR un vendredi soir sans tout relire. Il se combat de la même façon que dans une équipe classique : par une règle plutôt que par la bonne volonté. Le test d'écran, par exemple, ne se délègue pas.

### Ma base de connaissance, entre mémoire et journal

J'avais parié que 50 à 60% de mes documents étaient lus par un agent, mon Cloclo qui est joueur m'a défié en prédisant avant la mesure moins de 40%. C'est près des deux tiers sur le dernier mois (davantage en comptant les recherches par `grep`). Les documents de cadrage sont lus massivement : la quasi-totalité des epics, des rétrospectives et des fiches de fonctionnalité. La matière de reconnaissance et de relecture dort, et c'est son rôle d'archive.

Lu ne veut pas dire utile : cette mesure dit ce qui est ouvert, pas ce qui a changé une décision. Alors j'ai cherché les décisions, références d'architecture et accords cités comme **motif** : un refus, une réorientation, un défaut bloquant. Il y en a des dizaines, dans les rapports de revue comme dans les défauts bloquants. Dans les messages des agents, j'ai trouvé des cas nets : une question qui n'est pas posée parce qu'une règle écrite la tranche, une option écartée parce qu'une décision la contredit. Une question tranchée reste tranchée.

Deux nuances. Ces usages viennent surtout de mes règles de méthode, ma façon de travailler, bien plus que des décisions produit. Et la base est concentrée : quelques piliers sont cités des dizaines de fois, beaucoup de décisions ne le sont jamais dans la fenêtre que j'ai pu mesurer. Je ne peux pas dire combien d'actions auraient été différentes sans elle, faute de groupe témoin, et je n'ai qu'un cas de changement d'action confirmé, les autres sont plausibles.

Ma « majorité de commits de doc » mesure autre chose que ce que je croyais. En lignes, la doc pèse plutôt la moitié des ajouts. Beaucoup de ses commits sont minuscules, et une bonne part relève du pilotage : coordination, suivi, reprise. Mon journal de reprise est touché par une grosse partie des commits du dépôt. Il est devenu énorme et personne ne le lit de bout en bout : une session en parcourt une infime partie, par plages, ou le fouille par recherche. Il se comporte comme une base qu'on interroge.

Côté pourriture, de bonnes nouvelles : sur plus d'une centaine de décisions et de références d'architecture citées, aucune n'est citée sans être définie, et les liens cassés sont des liens d'archive. Le vrai coût est la place. Mon fichier de consignes c'est le potager qu'on arrose tous les matins, parce que chaque session le lit en entier. Tout le reste dort dans la remise, au fond du jardin, et se retrouve à la recherche. J'ai un test qui m'interdit d'agrandir le potager, mais il est presque plein. Alors je désherbe : l'énoncé d'une règle reste dans le potager, son pourquoi part à la remise.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/entrepot-arche-perdue.webp"
  alt="L'entrepôt final des Aventuriers de l'arche perdue (film de Steven Spielberg, 1981) : des milliers de caisses alignées à perte de vue, une silhouette minuscule au milieu" width="800" height="533" style="max-width: min(600px, 100%);" loading="lazy" />
  <figcaption>La remise, au fond du jardin.</figcaption>
</figure>

### Ce que ça coûte en tokens

Je suis sur un abonnement, pas facturé à l'usage. Le coût que je ressens n'est donc pas un montant, c'est un **quota** : une fenêtre de 5 heures et un plafond hebdomadaire, que je tapais souvent.

Le rapport est sans appel : ce que les agents relisent depuis le cache pèse des centaines de fois plus que ce qu'ils produisent. Le coût se loge dans ce qu'ils relisent à chaque tour, bien plus que dans ce qu'ils écrivent : la plupart de mes sessions principales vivent avec un contexte très chargé. Mes revues de sécurité, que je prenais pour le poste coûteux, pèsent une part marginale de l'ensemble.

Ma parade est venue du quota : Sonnet par défaut, Opus en conseiller. Les chiffres la confirment. Opus produisait l'essentiel des tokens de sortie les deux premières semaines, une petite part depuis la mi-octobre. La production n'a pas baissé, au contraire : la semaine la plus productive du mois arrive après la bascule (en tokens produits, ce qui ne dit pas tout du travail utile). Sous le même plafond, je fais plus de choses, et ça me semble aller plus vite. Reste le contexte : tant que mes sessions vivent longtemps, elles relisent beaucoup.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/ecoper-venise.webp"
  alt="Un homme dans une rue de Venise inondée vide un seau d'eau dans le canal, alors que l'eau lui monte déjà aux bottes" width="415" height="739" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>Mon quota hebdo, 10h du matin.</figcaption>
</figure>

### La dépendance, une dépendance comme une autre

Sur le dernier mois, j'ai tapé la limite d'usage plusieurs fois. Ce sont des épisodes : plusieurs sessions parallèles tombent sur le même plafond à la même minute. Je n'ai été réellement bloqué que rarement : le reste du temps, j'anticipais, et j'ai une solution de repli quand il le faut. J'essaie d'en avoir besoin le moins possible, et c'est une raison de plus de mon passage à Sonnet. Truc rigolo : je me suis retrouvé bloqué une fois à 100% du quota hebdo à 10h du matin alors que la remise à zéro était prévue à 14h. Désemparé que j'étais, et sans repli possible sur le moment, j'ai gratté dans mon compte et trouvé une option pour la déclencher plus tôt, présentée vraiment comme une fleur que me faisait Anthropic. Je l'ai actionnée, et le quota est bien repassé à 0. Apparemment, c'est un *limit reset*, que le fournisseur distribue [de temps en temps à certains abonnements](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset). Donc je prends ça comme un bonus, pas un droit, vu que c'est au bon vouloir du fournisseur.

Reste ce qu'aucun repli chez le même fournisseur ne protège : une panne, un changement de prix, un changement de conditions. Rien de neuf sous le soleil : une équipe dépend aussi de sa forge, de sa CI, de son hébergeur, de son IDE. Une dépendance ne se nie pas, elle se connaît. Alors si Claude Code disparaissait demain, voici ce qui survit et ce qui serait à reconstruire.

**Le corps survit** : documents, décisions, scripts, tests, CI. C'est l'essentiel du dépôt en volume, du texte et du code qu'un autre outil saurait lire. Et c'est voulu : ce qui a une valeur durable est écrit dans un format portable.

**Le chef d'orchestre serait à reconstruire** : les skills qui enchaînent les sessions, posent les questions fermées, distribuent le travail à des sous-agents. C'est une petite part du volume, mais c'est exactement la couche qui fait mon métier d'orchestrateur. Et comme le cadrage, les règles et les décisions sont écrits, c'est cette couche-là qu'on rebâtirait sur un autre outil, pas le projet.

### Ce qui s'use quand on ne s'en sert plus

Dernière chose que je ne maîtrise pas complètement : ce que je pratique moins s'émousse. Je tape moins de code, je débogue moins souvent à la main, et un savoir-faire qu'on n'exerce plus finit par rouiller. Je ne vais pas faire semblant du contraire.

Je distingue deux choses. Le **jugement** (savoir ce qui peut mal tourner, découper, nommer, refuser) est mobilisé tous les jours, dans chaque arbitrage : c'est un muscle qui travaille. Les notions d'architecture aussi, parce que je dois les employer pour trancher. Ce qui s'use, c'est la **main** : écrire un algorithme de tête, tenir un invariant dans une boucle, déboguer sans aide.

Pour celle-là, j'ai une parade, et elle est volontairement hors du travail : des défis d'algo, sur mon temps libre, sur une autre machine, avec mon propre outillage (une version de mon skill `mp-algo-contest`). Un mentor qui pose le problème, discute l'approche *avant* que je code, puis valide contre des tests cachés. Je m'y remets souvent.

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/pingu-muscle.webp"
  alt="Illustration générée par IA : Pingu en culturiste qui soulève une haltère, avec la bulle « Noot noot »" width="387" height="516" style="max-width: min(300px, 100%);" loading="lazy" />
  <figcaption>Mes défis d'algo du dimanche.</figcaption>
</figure>

## Alors, c'est quoi mon métier, maintenant ?

Si je devais résumer ce qui a changé, ce serait trois déplacements :

1. **Du code vers la décision.** Mon débit de décisions fixe la vitesse du projet, plus que ma vitesse de frappe.
2. **De l'écriture du programme vers l'écriture de ce qui permet de l'écrire** : cadrage, règles, mémoire, contrôles. Je construis la machine qui construit.
3. **De la confiance vers l'exécution.** Le jugement d'un agent, même bien tracé, reste un jugement. Ce qui compte a été confronté au réel : test joué, build vert, mutation tuée. La trace garantit que le jugement a eu lieu, sur ce code, sans trou.

Et j'avoue un truc. Au début, je vivais ça comme une perte. J'écrivais moins de code, donc je me sentais moins développeur. Puis j'ai réalisé que les compétences que j'utilise tous les jours sont celles que j'ai mis quinze ans à forger : savoir ce qui peut mal tourner, découper, nommer, refuser, relire. Sauf qu'elles s'appliquent à un niveau au-dessus.

Mon métier est devenu plus exigeant, et [tout le monde est loin de savoir le faire](/fr/blog/quand-tout-le-monde-sait-faire-ton-metier). **Les erreurs coûtent plus cher** : une mauvaise décision, ce sont cent fichiers générés dans le mauvais sens avant que quelqu'un s'en aperçoive.

J'ai dû apprendre à écrire pour que quelqu'un d'autre, humain ou non, puisse faire sans moi. Et ça, bizarrement, ça ressemble beaucoup à de l'enseignement.
Du coup la bonne nouvelle c'est que j'ai pas fini d'apprendre :)

<figure style="text-align: center;">
  <img src="/assets/images/posts/je-ne-code-plus-je-tranche/yoda-luke.webp"
  alt="Yoda sur le dos de Luke Skywalker pendant son entraînement, dans L'Empire contre-attaque (film d'Irvin Kershner, 1980)" width="739" height="415" style="max-width: min(600px, 100%);" loading="lazy" />
</figure>
