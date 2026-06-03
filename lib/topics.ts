export interface Topic {
  id: string;
  title: {
    fr: string;
    en: string;
    zh: string;
  };
  author: string;
  excerpt: {
    fr: string;
    en: string;
    zh: string;
  };
  prompt: {
    fr: string;
    en: string;
    zh: string;
  };
}

export const topics: Topic[] = [
  {
    id: 'camus',
    title: {
      fr: "L'Étranger - Albert Camus",
      en: "The Stranger - Albert Camus",
      zh: "局外人 - 阿尔贝·加缪"
    },
    author: "Albert Camus (1942)",
    excerpt: {
      fr: `« Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas. J'ai reçu un télégramme de l'asile : "Mère décédée. Enterrement demain. Sentiments distingués." Cela ne veut rien dire. C'était peut-être hier. »

L'asile de vieillards est à Marengo, à quatre-vingts kilomètres d'Alger. Je prendrai l'autobus à deux heures et j'arriverai dans l'après-midi. Ainsi, je pourrai veiller et je rentrerai demain soir. J'ai demandé deux jours de congé à mon patron et il ne pouvait pas me les refuser avec une excuse pareille. Mais il n'avait pas l'air content. Je lui ai même dit : « Ce n'est pas de ma faute. » Il n'a pas répondu. J'ai pensé alors que je n'aurais pas dû lui dire cela. En somme, je n'avais pas à m'excuser. C'était plutôt à lui de me présenter ses condoléances.`,
      en: `"Mother died today. Or maybe yesterday, I don't know. I received a telegram from the home: 'Mother deceased. Funeral tomorrow. Deepest sympathy.' That doesn't mean anything. It might have been yesterday."

The old people's home is at Marengo, about eighty kilometers from Algiers. I'll take the two o'clock bus and arrive in the afternoon. That way I can be there for the vigil and get back tomorrow night. I asked my boss for two days off and he couldn't refuse me with an excuse like that. But he didn't seem pleased. I even said, "It's not my fault." He didn't reply. Then I thought I shouldn't have said that. After all, I didn't have anything to apologize for. He should have offered me his condolences.`,
      zh: `"今天，妈妈死了。也许是昨天，我不知道。我收到了养老院的电报：'令堂逝世。明日葬礼。深表同情。'这什么也说明不了。也许是昨天的事。"

养老院在马伦戈，离阿尔及尔有八十公里。我将乘两点的公共汽车，下午到达。这样我就可以守灵，明天晚上回来。我向老板请了两天假，有这样的理由他不能拒绝。但他看起来不太高兴。我甚至对他说："这不是我的错。"他没有回答。后来我想我不应该那样说。毕竟，我没有什么需要道歉的。倒是他应该向我表示慰问。`
    },
    prompt: {
      fr: "Analysez comment Camus utilise l'indifférence de Meursault face à la mort de sa mère pour illustrer le concept de l'absurde.",
      en: "Analyze how Camus uses Meursault's indifference to his mother's death to illustrate the concept of the absurd.",
      zh: "分析加缪如何利用默尔索对母亲之死的冷漠来说明荒诞的概念。"
    }
  },
  {
    id: 'tremblay',
    title: {
      fr: "Les Belles-Sœurs - Michel Tremblay",
      en: "The Sisters-in-Law - Michel Tremblay",
      zh: "妯娌们 - 米歇尔·特朗布莱"
    },
    author: "Michel Tremblay (1968)",
    excerpt: {
      fr: `GERMAINE LAUZON : Linda! Linda! Viens ici! J'tai déjà dit cent fois de pas laisser traîner tes affaires partout! Linda!

LINDA : Bon, ça y est, a' recommence!

GERMAINE : T'aurais-tu vu mes timbres, par hasard?

LINDA : Non, j'les ai pas vus!

GERMAINE : Viens-tu me dire que tu les as pris?

LINDA : J'vous dis que je les ai pas pris, vos maudits timbres!

GERMAINE : Surveille ta langue, toi! J'tai dit que j'avais gagné un million de timbres-primes, pis y faut que je les colle toutes si je veux avoir mes cadeaux. Ça fait que j'ai décidé d'inviter mes sœurs pis mes belles-sœurs pour une partie de collage de timbres.`,
      en: `GERMAINE LAUZON: Linda! Linda! Come here! I've told you a hundred times not to leave your things lying around everywhere! Linda!

LINDA: Here we go again!

GERMAINE: Have you seen my stamps, by any chance?

LINDA: No, I haven't seen them!

GERMAINE: Are you telling me you took them?

LINDA: I'm telling you I didn't take your damn stamps!

GERMAINE: Watch your language! I told you I won a million trading stamps, and I have to paste them all if I want my gifts. So I decided to invite my sisters and sisters-in-law for a stamp-pasting party.`,
      zh: `日耳曼娜·洛松：琳达！琳达！过来！我已经告诉你一百遍了，不要把你的东西到处乱放！琳达！

琳达：好了，她又开始了！

日耳曼娜：你碰巧看到我的邮票了吗？

琳达：没有，我没看到！

日耳曼娜：你是说你拿了？

琳达：我告诉你我没拿你那该死的邮票！

日耳曼娜：注意你的语言！我告诉过你我赢了一百万张积分券，如果我想要礼物就得把它们全贴上。所以我决定邀请我的姐妹和妯娌们来参加一个贴邮票派对。`
    },
    prompt: {
      fr: "Démontrez comment Tremblay utilise le joual et les tensions familiales pour critiquer la société québécoise des années 1960.",
      en: "Demonstrate how Tremblay uses joual and family tensions to critique Quebec society in the 1960s.",
      zh: "展示特朗布莱如何利用joual方言和家庭矛盾来批评1960年代的魁北克社会。"
    }
  },
  {
    id: 'nelligan',
    title: {
      fr: "Soir d'hiver - Émile Nelligan",
      en: "Winter Evening - Émile Nelligan",
      zh: "冬夜 - 埃米尔·奈利根"
    },
    author: "Émile Nelligan (1899)",
    excerpt: {
      fr: `Ah! comme la neige a neigé!
Ma vitre est un jardin de givre.
Ah! comme la neige a neigé!
Qu'est-ce que le spasme de vivre
À la douleur que j'ai, que j'ai!

Tous les étangs gisent gelés,
Mon âme est noire : Où vis-je? où vais-je?
Tous ses espoirs gisent gelés :
Je suis la nouvelle Norvège
D'où les blonds ciels s'en sont allés.

Pleurez, oiseaux de février,
Au sinistre frisson des choses,
Pleurez, oiseaux de février,
Pleurez mes pleurs, pleurez mes roses,
Aux branches du genévrier.

Ah! comme la neige a neigé!
Ma vitre est un jardin de givre.
Ah! comme la neige a neigé!
C'est de vivre un long cercueil noir
Que ce spasme de vivre en chair!`,
      en: `Ah! how the snow has snowed!
My window is a garden of frost.
Ah! how the snow has snowed!
What is this spasm of living
To the pain I have, I have!

All the ponds lie frozen,
My soul is black: Where do I live? where am I going?
All its hopes lie frozen:
I am the new Norway
From which the fair skies have departed.

Weep, birds of February,
At the sinister shudder of things,
Weep, birds of February,
Weep my tears, weep my roses,
On the branches of the juniper.

Ah! how the snow has snowed!
My window is a garden of frost.
Ah! how the snow has snowed!
To live is a long black coffin
This spasm of living in flesh!`,
      zh: `啊！雪下得多大啊！
我的窗户是一座霜花园。
啊！雪下得多大啊！
这活着的痉挛算什么
比起我承受的痛苦！

所有的池塘都结冰了，
我的灵魂是黑暗的：我住在哪里？我要去哪里？
所有的希望都冰冻了：
我是新的挪威
那里美丽的天空已经离去。

哭泣吧，二月的鸟儿，
在万物阴森的颤栗中，
哭泣吧，二月的鸟儿，
哭泣我的泪水，哭泣我的玫瑰，
在杜松的枝头。

啊！雪下得多大啊！
我的窗户是一座霜花园。
啊！雪下得多大啊！
活着就是一口长长的黑棺材
这肉体中活着的痉挛！`
    },
    prompt: {
      fr: "Analysez comment Nelligan exprime sa détresse psychologique à travers les images hivernales et la symbolique du froid.",
      en: "Analyze how Nelligan expresses his psychological distress through winter imagery and cold symbolism.",
      zh: "分析奈利根如何通过冬季意象和寒冷象征来表达他的心理困扰。"
    }
  }
];
