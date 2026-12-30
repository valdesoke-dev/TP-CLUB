https://github.com/valdesoke-dev/TP-CLUB.git

Fonction afficherDemandes() refactorisée 
 Méthodes :
 -extraction de fonctions (réduire et séparer les rôles la fonction principale en de petites fonctions)
 -retour anticipé : ajouté un return à la fin de l'exécution de la fonction
 -template literals(ittéraux de gabarit) : concaténation avec le '$'
 -arrow function (focntions fléchées) : utilisation de =>

 **`onclick` inline**
 Méthodes
 J'ai créé un bouton avec id a part ensuite je recupère avec querySelector

 **Aucune modularisation**
 Methodes
 J'ai créé un dossier js qui contient le code javascript du site dans un fichier js puis ce code a été importé dans les html avec un script type=module

 | **Validation limitée**
 Methodes
 Ajout de caractères réguliers en créant la constante regexEmail + vérification dans le form avec un if

 **`prochain` géré manuellement** 
 Méthodes
 J'ai utilis demandes.length pour retourner le nombre d'éléments dans le tableau avec un opérateur tenaire '?:' ce qui fait que si les tableau de contient des éléments on exécute la partie après le  '?' s'il est vide on retourne 1 après ':'