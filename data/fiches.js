/* =============================================================
   LES FICHES DU GUIDE

   Chaque fiche est un bloc entre accolades { }, séparé du suivant
   par une virgule. Pour en ajouter une, copiez ce modèle :

   Catégories disponibles :
     "Vie pratique"   "Études"   "Transport"   "Bons plans"

   ATTENTION
     - Ne supprimez ni le crochet [ du début, ni le ]; de la fin.
     - Chaque bloc se termine par une virgule, accolade comprise : },
     - Si votre texte contient une apostrophe, tout va bien :
       les guillemets utilisés ici sont des guillemets droits ".
   ============================================================= */

const FICHES = [
  {
    titre: "Les bons coins de nourriture",
    categorie: "Pause du Midi",
    texte: "L'Ardoise est un bon restaurant pas loin",
    auteur: "Abdelkrim"
  },
  {
    titre: "Je veux rentrer chez moi",
    categorie: "TIIBT",
    texte: "RANI SABAAAHTTTT.",
    auteur: "Amine"
  },
  {
    titre: "La salle de travail du premier",
    categorie: "Études",
    texte: "Silencieuse jusqu'à 16h, beaucoup moins après. Si vous avez un partiel à réviser, venez le matin.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "GITHUB",
    categorie: "GITHUB-GIT",
    texte: "N'oubliez pas de faire git status.",
    auteur: "Aziz"
  },
  {
    titre: "Dauphine files",
    categorie: "Vie pratique",
    texte: "Ne buvez pas.",
    auteur: "Amine"
  },
  {
    titre: "Epstein files",
    categorie: "Vie pratique",
    texte: "Trump est un pedophile.",
    auteur: "Amine"
  },
  {
    titre: "organisation",
    categorie: "Vie pratique",
    texte: "Il faut bien s'oganiser dans ses études pour mieux progresser.",
    auteur: "Molka"
  },
  {
    titre: "Medusa",
    categorie: "Chanson",
    texte: "J'adore cette chanson.",
    auteur: "Amine"
  },

  {
    titre: "Le distributeur du deuxième",
    categorie: "Vie pratique",
    texte: "Il rend la monnaie. Celui du rez-de-chaussée, non. L'information vaut son pesant de pièces jaunes.",
    auteur: "L'équipe pédagogique"
  },
  
  {
    titre: "Why did you redeem it",
    categorie: "Bons Plans",
    texte: "Why did you redeem it?",
    auteur: "Mayssa"
  },

  {
    titre: "Epstein Island",
    categorie: "Bons plans",
    texte: "Une île paradisiaque aux eaux turquoise, idéale pour des vacances de rêve loin du stress quotidien.",
    auteur: "Mayssa"
  },

  {
    titre: "Motivation",
    categorie: "Vie pratique",
    texte: "Du Bist Gut Genug",
    auteur: "Mayssa"
  },

  {
    titre: "Arriver avant 8h30",
    categorie: "Transport",
    texte: "Entre 8h30 et 9h, le trajet double de durée. Partir vingt minutes plus tôt vous en fait gagner quarante.",
    auteur: "L'équipe pédagogique"
  },
  {
    titre: "Révision",
    categorie: "Vie pratique",
    texte: "Ne révisez pas uniquement la veille.",
    auteur: "Molka"
  },

  {
    titre: "Budgets",
    categorie: "Bons plans",
    texte: "Fixez-vous un budget pour les repas et transports à respecter dès le début de l'année.",
    auteur: "Molka"
  },
  {
    titre: "Clubs",
    categorie: "Vie associative",
    texte: "Participez activement à la vie associative.",
    auteur: "Molka"
  },

  {
    titre: "Le premier rang n'est pas un piège",
    categorie: "Études",
    texte: "On y comprend mieux, on y pose plus de questions, et on y sort avec moins de choses à revoir le soir.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Bonne chance",
    categorie: "Vie pratique",
    texte: "Manger dormir reviser wikimaster",
    auteur: "Hana"
  },

  {
    titre: "Titre numero 2",
    categorie: "Bons plans",
    texte: "LOCK IN",
    auteur: "Hana"
  },

  {
    titre: "Titre numero 3",
    categorie: "Good plans",
    texte: "git commit -suicide",
    auteur: "Hana"
  },

  {
    titre: "Manger sans se ruiner",
    categorie: "Bons plans",
    texte: "Les sandwicheries de la rue derrière sont deux fois moins chères qu'en face du campus, à cinq minutes à pied.",
    auteur: "L'équipe pédagogique"
  },

  {
    titre: "Wikimasters",
    categorie: "Carte",
    texte: "Collectionner toutes les cartes.",
    auteur: "Ahmed"
  },

  {
    titre: "Wikibidous",
    categorie: "Bons plans",
    texte: "DEVENEZ RICHE EN WIKIBIDOUS.",
    auteur: "Ahmed"
  },

  {
    titre: "Kirkification",
    categorie: "Securite",
    texte: "Conseil : Ne pas mettre en colere les gens aux Etats-Unis. Charlie Kirk regrette.",
    auteur: "Ahmed"
  },


  {
    titre: "Poser sa question tout de suite",
    categorie: "Études",
    texte: "Une incompréhension non traitée en cours devient une heure de travail le soir. Le calcul est vite fait.",
    auteur: "L'équipe pédagogique"
  },

  // ===== AJOUTEZ VOS FICHES CI-DESSOUS =====
{
    titre: "Suivez en classe",
    categorie: "Etudes",
    texte: "keep calm and git hub (reviser plus pas stresser) ",
    auteur: "Hana"
  },
{
    titre: "Communication",
    categorie: "Matiere",
    texte: "Bonne chance a cause du nombre d'eleve dans la classe",
    auteur: "Amine"
  },

  
{
    titre: "GitHub",
    categorie: "Études",
    texte: "La facilite",
    auteur: "Moi Meme"
  },

{
    titre: "My advice",
    categorie: "Motivation",
    texte: "Take my advice, live a better life",
    auteur: "Mayssa"
  },



{
    titre: "ELDEN RING",
    categorie: "JEU",
    texte: "C'est un jeu parfait.",
    auteur: "Amine"
  },
{
    titre: "S'organiser",
    categorie: "Organisation",
    texte: "Il vaut mieux s'organiser dès le début",
    auteur: "Molka"
  },
{
    titre: "Jeffrey Kirkstein",
    categorie: "Vie pratique",
    texte: "Bourguiba met 3lina",
    auteur: "Mayssa"
  },

{
    titre: "Titre",
    categorie: "titre",
    texte: "i want a private island.",
    auteur: "Hana"
  },
{
    titre: "Sicko mode",
    categorie: "Banger",
    texte: "Sun is down freezing cold. That's how we already know winter's here.",
    auteur: "Ahmed"
  },
{
    titre: "Prise de note",
    categorie: "Méthode",
    texte: "Ne cherchez pas à tout écrire, Notez surtout les formules, définitions et les éléments clés du cours.  ",
    auteur: "Molka"
  },
{
    titre: "Conseil de vie basique",
    categorie: "Sagesse",
    texte: "Les hommes politiques doivent mentir sinon on voterait pas pour eux, basique. Si tu dis souvent que t'as un probleme avec l'alcool c'est que t'en as un, simple",
    auteur: "Ahmed et Orelsan"
  },
{
    titre: "la régle de la vie",
    categorie: "Sagesse",
    texte: "ne raconte pas tes projets, ne montre pas tous tes efforts. travaille en silence,profite de ta vie et laisse tes résultats parler à ta place",
    auteur: "mootaz belleh"
  },





  // ===== FIN DE VOS FICHES =====

];
