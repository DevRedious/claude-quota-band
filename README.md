# quota-band

Un bandeau fin au-dessus de la zone de saisie de Claude Code qui affiche, sur une seule ligne, l'utilisation de vos quotas : la session de 5 heures et la semaine (plus les limites par modèle quand elles existent). Chaque quota a une barre de progression fine — verte tant qu'on est loin de la limite, orange à partir de 70 %, rouge à partir de 90 % — suivie du pourcentage et du temps restant avant la réinitialisation. Les chiffres se mettent à jour à chaque réponse du modèle. La commande `/quotas` masque ou réaffiche le bandeau.

![Aperçu du bandeau quota-band au-dessus de la zone de saisie](docs/apercu.png)

*Aperçu du rendu dans l'application de bureau (valeurs d'exemple).*

## Installation

Dans une session Claude Code (terminal) :

```
/plugin install quota-band --marketplace DevRedious/claude-quota-band
```

Répondez `y` pour ajouter la marketplace, puis choisissez la portée (« user » recommandé).

Depuis un shell :

```
claude plugin install quota-band --marketplace DevRedious/claude-quota-band
```

Dans l'application de bureau, là où `/plugin` ne fonctionne pas : cliquez sur **+** à côté de la zone de saisie, puis **Plugins**, **Add marketplace** avec `DevRedious/claude-quota-band`, puis **Add plugin**.

Les quotas ne s'affichent qu'avec un abonnement Claude (Pro / Max) ; le bandeau attend la première réponse du modèle pour avoir des chiffres.

## Licence

MIT — voir [LICENSE](LICENSE).
