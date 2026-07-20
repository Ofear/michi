import type { SkillId } from "@/domain/curriculum";
import type { StageId } from "@/domain/types";

export type ReviewItem = {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  skillIds: SkillId[];
  prompt: string;
  reading: string;
  answerHelpKey: string;
};

export type ConversationTurn = {
  id: string;
  speaker: "coach" | "learner";
  japanese: string;
  kana?: string;
  reading: string;
  helpKey: string;
  furigana?: Array<{ base: string; reading?: string }>;
};

export type ConversationScenario = {
  id: string;
  curriculumNodeId: string;
  stageId: StageId;
  durationMinutes: number;
  mode: "deterministic-fallback";
  reviewStatus: "draft" | "reviewed";
  titleKey?: string;
  descriptionKey?: string;
  turns: ConversationTurn[];
};

export const reviewItems: ReviewItem[] = [
  {
    id: "review-small-tsu-kit-te",
    curriculumNodeId: "a0-foundation",
    stageId: "a0",
    skillIds: ["reading", "pronunciation"],
    prompt: "きって",
    reading: "kitte",
    answerHelpKey: "views.reviewAnswerHelp",
  },
  {
    id: "review-a1-one-polite-request",
    curriculumNodeId: "a1-foundation",
    stageId: "a1",
    skillIds: ["speaking", "interaction", "vocabulary", "pragmatics"],
    prompt: "ひとつ おねがいします",
    reading: "hitotsu onegaishimasu",
    answerHelpKey: "views.reviewA1AnswerHelp",
  },
  {
    id: "review-a2-targeted-repair",
    curriculumNodeId: "a2-foundation",
    stageId: "a2",
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    prompt: "さいごの ところを、もういちど おねがいします",
    reading: "Saigo no tokoro o, mou ichido onegaishimasu",
    answerHelpKey: "views.reviewA2AnswerHelp",
  },
  {
    id: "review-b1-verified-summary",
    curriculumNodeId: "b1-foundation",
    stageId: "b1",
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    prompt: "要するに、追加料金なしで変更できるんですね",
    reading: "You suru ni, tsuika ryoukin nashi de henkou dekiru n desu ne",
    answerHelpKey: "views.reviewB1AnswerHelp",
  },
  {
    id: "review-b2-calibrated-recommendation",
    curriculumNodeId: "b2-foundation",
    stageId: "b2",
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    prompt: "現時点ではA案が有力ですが、地方での結果はまだ分かりません",
    reading: "Genjiten de wa A-an ga yuuryoku desu ga, chihou de no kekka wa mada wakarimasen",
    answerHelpKey: "views.reviewB2AnswerHelp",
  },
  {
    id: "review-c1-conditional-alignment",
    curriculumNodeId: "c1-foundation",
    stageId: "c1",
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    prompt: "方向性には賛成ですが、実施への参加は社内確認後です",
    reading: "Houkousei ni wa sansei desu ga, jisshi e no sanka wa shanai kakunin-go desu",
    answerHelpKey: "views.reviewC1AnswerHelp",
  },
  {
    id: "review-c2-evidence-boundary",
    curriculumNodeId: "c2-foundation",
    stageId: "c2",
    skillIds: ["listening", "speaking", "interaction", "pragmatics"],
    prompt: "確認できないことは、存在しないことと同じではありません",
    reading: "Kakunin dekinai koto wa, sonzai shinai koto to onaji dewa arimasen",
    answerHelpKey: "views.reviewC2AnswerHelp",
  },
];

export const conversationScenarios: ConversationScenario[] = [
  {
    id: "a0-first-meeting",
    curriculumNodeId: "a0-real-world-scenario",
    stageId: "a0",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.a0Title",
    descriptionKey: "scenario.a0Description",
    turns: [
      {
        id: "coach-introduction",
        speaker: "coach",
        japanese: "はじめまして。田中です。",
        kana: "はじめまして。たなかです。",
        reading: "Hajimemashite. Tanaka desu.",
        helpKey: "scenario.a0CoachHelp",
        furigana: [{ base: "はじめまして。" }, { base: "田中", reading: "たなか" }, { base: "です。" }],
      },
      {
        id: "learner-reply",
        speaker: "learner",
        japanese: "はじめまして。よろしく おねがいします。",
        reading: "Hajimemashite. Yoroshiku onegaishimasu.",
        helpKey: "scenario.a0LearnerHelp",
      },
      {
        id: "coach-origin-question",
        speaker: "coach",
        japanese: "どこから きましたか。",
        reading: "Doko kara kimashita ka?",
        helpKey: "scenario.a0CoachOriginHelp",
      },
      {
        id: "learner-repair",
        speaker: "learner",
        japanese: "すみません。ゆっくり おねがいします。",
        reading: "Sumimasen. Yukkuri onegaishimasu.",
        helpKey: "scenario.a0LearnerRepairHelp",
      },
      {
        id: "coach-origin-repeat",
        speaker: "coach",
        japanese: "どこから　きましたか。",
        reading: "Doko kara kimashita ka?",
        helpKey: "scenario.a0CoachRepeatHelp",
      },
      {
        id: "learner-origin",
        speaker: "learner",
        japanese: "アメリカから きました。",
        reading: "Amerika kara kimashita.",
        helpKey: "scenario.a0LearnerOriginHelp",
      },
      {
        id: "coach-acknowledgement",
        speaker: "coach",
        japanese: "そうですか。よろしく おねがいします。",
        reading: "Sou desu ka. Yoroshiku onegaishimasu.",
        helpKey: "scenario.a0CoachAcknowledgeHelp",
      },
      {
        id: "learner-closing",
        speaker: "learner",
        japanese: "ありがとうございます。では、また。",
        reading: "Arigatou gozaimasu. Dewa, mata.",
        helpKey: "scenario.a0LearnerClosingHelp",
      },
    ],
  },
  {
    id: "a1-one-item-request",
    curriculumNodeId: "a1-real-world-scenario",
    stageId: "a1",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.a1Title",
    descriptionKey: "scenario.a1Description",
    turns: [
      {
        id: "coach-order-question",
        speaker: "coach",
        japanese: "いらっしゃいませ。ご注文は？",
        kana: "いらっしゃいませ。ごちゅうもんは？",
        reading: "Irasshaimase. Gochuumon wa?",
        helpKey: "scenario.a1CoachQuestionHelp",
        furigana: [{ base: "いらっしゃいませ。ご" }, { base: "注文", reading: "ちゅうもん" }, { base: "は？" }],
      },
      {
        id: "learner-one-item-request",
        speaker: "learner",
        japanese: "すみません。コーヒーをひとつ おねがいします。",
        reading: "Sumimasen. Koohii o hitotsu onegaishimasu.",
        helpKey: "scenario.a1LearnerRequestHelp",
      },
      {
        id: "coach-order-confirmation",
        speaker: "coach",
        japanese: "はい、コーヒーをひとつですね。",
        reading: "Hai, koohii o hitotsu desu ne.",
        helpKey: "scenario.a1CoachConfirmHelp",
      },
      {
        id: "learner-confirmation",
        speaker: "learner",
        japanese: "はい、おねがいします。",
        reading: "Hai, onegaishimasu.",
        helpKey: "scenario.a1LearnerConfirmHelp",
      },
      {
        id: "coach-price",
        speaker: "coach",
        japanese: "ごひゃくえんです。",
        reading: "Gohyaku en desu.",
        helpKey: "scenario.a1CoachPriceHelp",
      },
      {
        id: "learner-price-confirmation",
        speaker: "learner",
        japanese: "ごひゃくえんですか。",
        reading: "Gohyaku en desu ka?",
        helpKey: "scenario.a1LearnerPriceHelp",
      },
      {
        id: "coach-price-confirmation",
        speaker: "coach",
        japanese: "はい、ごひゃくえんです。",
        reading: "Hai, gohyaku en desu.",
        helpKey: "scenario.a1CoachPriceConfirmHelp",
      },
      {
        id: "learner-thanks",
        speaker: "learner",
        japanese: "はい、わかりました。ありがとうございます。",
        reading: "Hai, wakarimashita. Arigatou gozaimasu.",
        helpKey: "scenario.a1LearnerThanksHelp",
      },
    ],
  },
  {
    id: "a2-delayed-arrival",
    curriculumNodeId: "a2-real-world-scenario",
    stageId: "a2",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.a2Title",
    descriptionKey: "scenario.a2Description",
    turns: [
      {
        id: "coach-hotel-answer",
        speaker: "coach",
        japanese: "はい、山のホテルです。",
        kana: "はい、やまのホテルです。",
        reading: "Hai, Yama no Hoteru desu.",
        helpKey: "scenario.a2CoachAnswerHelp",
        furigana: [{ base: "はい、" }, { base: "山", reading: "やま" }, { base: "のホテルです。" }],
      },
      {
        id: "learner-delay-context",
        speaker: "learner",
        japanese: "リーで予約しています。電車が遅れていて、8時ごろ着く予定です。",
        kana: "リーでよやくしています。でんしゃがおくれていて、はちじごろつくよていです。",
        reading: "Rii de yoyaku shite imasu. Densha ga okurete ite, hachiji goro tsuku yotei desu.",
        helpKey: "scenario.a2LearnerDelayHelp",
        furigana: [
          { base: "リーで" }, { base: "予約", reading: "よやく" }, { base: "しています。" },
          { base: "電車", reading: "でんしゃ" }, { base: "が" }, { base: "遅", reading: "おく" }, { base: "れていて、8" },
          { base: "時", reading: "じ" }, { base: "ごろ" }, { base: "着", reading: "つ" }, { base: "く" }, { base: "予定", reading: "よてい" }, { base: "です。" },
        ],
      },
      {
        id: "coach-reservation-confirmation",
        speaker: "coach",
        japanese: "リー様ですね。予約は大丈夫ですが、駅からの送迎は7時半までです。",
        kana: "リーさまですね。よやくはだいじょうぶですが、えきからのそうげいはしちじはんまでです。",
        reading: "Rii-sama desu ne. Yoyaku wa daijoubu desu ga, eki kara no sougei wa shichiji-han made desu.",
        helpKey: "scenario.a2CoachPickupLimitHelp",
        furigana: [
          { base: "リー" }, { base: "様", reading: "さま" }, { base: "ですね。" }, { base: "予約", reading: "よやく" },
          { base: "は" }, { base: "大丈夫", reading: "だいじょうぶ" }, { base: "ですが、" }, { base: "駅", reading: "えき" },
          { base: "からの" }, { base: "送迎", reading: "そうげい" }, { base: "は7" }, { base: "時半", reading: "じはん" }, { base: "までです。" },
        ],
      },
      {
        id: "learner-targeted-repair",
        speaker: "learner",
        japanese: "すみません。送迎の時間を、もう一度お願いします。",
        kana: "すみません。そうげいのじかんを、もういちどおねがいします。",
        reading: "Sumimasen. Sougei no jikan o, mou ichido onegaishimasu.",
        helpKey: "scenario.a2LearnerRepairHelp",
        furigana: [
          { base: "すみません。" }, { base: "送迎", reading: "そうげい" }, { base: "の" }, { base: "時間", reading: "じかん" },
          { base: "を、もう" }, { base: "一度", reading: "いちど" }, { base: "お" }, { base: "願", reading: "ねが" }, { base: "いします。" },
        ],
      },
      {
        id: "coach-repeat-alternative",
        speaker: "coach",
        japanese: "送迎は7時半までです。8時なら、駅からタクシーで15分ぐらいです。",
        kana: "そうげいはしちじはんまでです。はちじなら、えきからタクシーでじゅうごふんぐらいです。",
        reading: "Sougei wa shichiji-han made desu. Hachiji nara, eki kara takushii de juugo-fun gurai desu.",
        helpKey: "scenario.a2CoachAlternativeHelp",
      },
      {
        id: "learner-confirm-alternative",
        speaker: "learner",
        japanese: "7時半までですね。では、駅からタクシーで行きます。",
        kana: "しちじはんまでですね。では、えきからタクシーでいきます。",
        reading: "Shichiji-han made desu ne. Dewa, eki kara takushii de ikimasu.",
        helpKey: "scenario.a2LearnerAlternativeHelp",
      },
      {
        id: "coach-meal-condition",
        speaker: "coach",
        japanese: "わかりました。夕食は8時半までですが、間に合いますか。",
        kana: "わかりました。ゆうしょくははちじはんまでですが、まにあいますか。",
        reading: "Wakarimashita. Yuushoku wa hachiji-han made desu ga, maniaimasu ka.",
        helpKey: "scenario.a2CoachMealHelp",
      },
      {
        id: "learner-meal-confirmation",
        speaker: "learner",
        japanese: "はい、間に合うと思います。もっと遅れる場合は、また電話します。",
        kana: "はい、まにあうとおもいます。もっとおくれるばあいは、またでんわします。",
        reading: "Hai, maniau to omoimasu. Motto okureru baai wa, mata denwa shimasu.",
        helpKey: "scenario.a2LearnerMealHelp",
      },
      {
        id: "coach-final-confirmation",
        speaker: "coach",
        japanese: "承知しました。ご予約はそのままにしておきます。お気をつけて。",
        kana: "しょうちしました。ごよやくはそのままにしておきます。おきをつけて。",
        reading: "Shouchi shimashita. Go-yoyaku wa sono mama ni shite okimasu. Oki o tsukete.",
        helpKey: "scenario.a2CoachFinalHelp",
      },
      {
        id: "learner-closing",
        speaker: "learner",
        japanese: "ありがとうございます。では、8時ごろに伺います。",
        kana: "ありがとうございます。では、はちじごろにうかがいます。",
        reading: "Arigatou gozaimasu. Dewa, hachiji goro ni ukagaimasu.",
        helpKey: "scenario.a2LearnerClosingHelp",
      },
    ],
  },
  {
    id: "b1-disrupted-journey-resolution",
    curriculumNodeId: "b1-real-world-scenario",
    stageId: "b1",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.b1Title",
    descriptionKey: "scenario.b1Description",
    turns: [
      { id: "coach-service-opening", speaker: "coach", japanese: "お待たせしました。どのようなことでお困りですか。", reading: "Omatase shimashita. Dono you na koto de okomari desu ka.", helpKey: "scenario.b1CoachOpeningHelp" },
      { id: "learner-problem-frame", speaker: "learner", japanese: "列車が運休になり、予約した旅館に今日中に着けなくなりました。予約の変更について相談したいです。", reading: "Ressha ga unkyuu ni nari, yoyaku shita ryokan ni kyoujuu ni tsukenaku narimashita. Yoyaku no henkou ni tsuite soudan shitai desu.", helpKey: "scenario.b1LearnerProblemHelp" },
      { id: "coach-policy", speaker: "coach", japanese: "当日の変更は、通常キャンセル料がかかります。ただ、運休証明書があれば確認できます。", reading: "Toujitsu no henkou wa, tsuujou kyanseru-ryou ga kakarimasu. Tada, unkyuu shoumeisho ga areba kakunin dekimasu.", helpKey: "scenario.b1CoachPolicyHelp" },
      { id: "learner-clarify-condition", speaker: "learner", japanese: "途中までは分かりましたが、証明書があれば何を確認できるのか、もう一度お願いします。", reading: "Tochuu made wa wakarimashita ga, shoumeisho ga areba nani o kakunin dekiru no ka, mou ichido onegaishimasu.", helpKey: "scenario.b1LearnerClarifyHelp" },
      { id: "coach-exception", speaker: "coach", japanese: "証明書を送っていただければ、キャンセル料なしで明日に変更できる可能性があります。", reading: "Shoumeisho o okutte itadakereba, kyanseru-ryou nashi de ashita ni henkou dekiru kanousei ga arimasu.", helpKey: "scenario.b1CoachExceptionHelp" },
      { id: "learner-evidence", speaker: "learner", japanese: "鉄道会社のアプリに証明書があります。今、メールで送ってもいいですか。", reading: "Tetsudou gaisha no apuri ni shoumeisho ga arimasu. Ima, meeru de okutte mo ii desu ka.", helpKey: "scenario.b1LearnerEvidenceHelp" },
      { id: "coach-options", speaker: "coach", japanese: "はい。確認後、同じ部屋なら明日の空きがあります。食事付きのプランは満室です。", reading: "Hai. Kakunin-go, onaji heya nara ashita no aki ga arimasu. Shokuji-tsuki no puran wa manshitsu desu.", helpKey: "scenario.b1CoachOptionsHelp" },
      { id: "learner-negotiate", speaker: "learner", japanese: "部屋が同じなら大丈夫です。食事なしに変更した場合、料金はいくらになりますか。", reading: "Heya ga onaji nara daijoubu desu. Shokuji nashi ni henkou shita baai, ryoukin wa ikura ni narimasu ka.", helpKey: "scenario.b1LearnerNegotiateHelp" },
      { id: "coach-price", speaker: "coach", japanese: "食事分を引いて、12000円です。変更手数料はかかりません。", reading: "Shokuji-bun o hiite, ichiman nisen en desu. Henkou tesuuryou wa kakarimasen.", helpKey: "scenario.b1CoachPriceHelp" },
      { id: "learner-confirm-solution", speaker: "learner", japanese: "要するに、明日の同じ部屋に食事なしで変更し、合計12000円、追加手数料なしですね。", reading: "You suru ni, ashita no onaji heya ni shokuji nashi de henkou shi, goukei ichiman nisen en, tsuika tesuuryou nashi desu ne.", helpKey: "scenario.b1LearnerConfirmHelp" },
      { id: "coach-final", speaker: "coach", japanese: "はい。証明書の確認後、変更内容をメールでお送りします。", reading: "Hai. Shoumeisho no kakunin-go, henkou naiyou o meeru de ookuri shimasu.", helpKey: "scenario.b1CoachFinalHelp" },
      { id: "learner-close", speaker: "learner", japanese: "分かりました。今日中にメールが来なければ、もう一度連絡します。ありがとうございます。", reading: "Wakarimashita. Kyoujuu ni meeru ga konakereba, mou ichido renraku shimasu. Arigatou gozaimasu.", helpKey: "scenario.b1LearnerCloseHelp" },
    ],
  },
  {
    id: "b2-pilot-scope-decision",
    curriculumNodeId: "b2-real-world-scenario",
    stageId: "b2",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.b2Title",
    descriptionKey: "scenario.b2Description",
    turns: [
      { id: "coach-open", speaker: "coach", japanese: "本日は試験導入の範囲と開始時期を決めたいと思います。", reading: "Honjitsu wa shiken dounyuu no hani to kaishi jiki o kimetai to omoimasu.", helpKey: "scenario.b2CoachOpenHelp" },
      { id: "learner-frame", speaker: "learner", japanese: "承知しました。費用、利用者への影響、準備期間の三点を基準に比較してもよろしいでしょうか。", reading: "Shouchi shimashita. Hiyou, riyousha e no eikyou, junbi kikan no santen o kijun ni hikaku shite mo yoroshii deshou ka.", helpKey: "scenario.b2LearnerFrameHelp" },
      { id: "coach-proposal", speaker: "coach", japanese: "はい。私は来月から全拠点で始めるA案がよいと思います。準備はほぼ終わっています。", reading: "Hai. Watashi wa raigetsu kara zenkyoten de hajimeru A-an ga yoi to omoimasu. Junbi wa hobo owatte imasu.", helpKey: "scenario.b2CoachProposalHelp" },
      { id: "learner-challenge", speaker: "learner", japanese: "一点、前提を確認させてください。利用者テストは二拠点だけで、地方拠点の結果はまだありません。", reading: "Itten, zentei o kakunin sasete kudasai. Riyousha tesuto wa nikyoten dake de, chihou kyoten no kekka wa mada arimasen.", helpKey: "scenario.b2LearnerChallengeHelp" },
      { id: "coach-risk", speaker: "coach", japanese: "確かに、その点は未確認です。ただ、開始を遅らせると契約更新に間に合いません。", reading: "Tashika ni, sono ten wa mikakunin desu. Tada, kaishi o okuraseru to keiyaku koushin ni maniaimasen.", helpKey: "scenario.b2CoachRiskHelp" },
      { id: "learner-options", speaker: "learner", japanese: "では、来月は二拠点で開始し、地方拠点は一か月後に結果を見て判断する案はいかがでしょうか。", reading: "Dewa, raigetsu wa nikyoten de kaishi shi, chihou kyoten wa ikkagetsu-go ni kekka o mite handan suru an wa ikaga deshou ka.", helpKey: "scenario.b2LearnerOptionsHelp" },
      { id: "coach-condition", speaker: "coach", japanese: "その場合、契約上の最低利用数を満たせるか確認が必要です。", reading: "Sono baai, keiyaku-jou no saitei riyousuu o mitaseru ka kakunin ga hitsuyou desu.", helpKey: "scenario.b2CoachConditionHelp" },
      { id: "learner-owner", speaker: "learner", japanese: "私が今日中に契約条件を確認します。条件を満たせれば、段階導入で合意できますか。", reading: "Watashi ga kyoujuu ni keiyaku jouken o kakunin shimasu. Jouken o mitasereba, dankai dounyuu de goui dekimasu ka.", helpKey: "scenario.b2LearnerOwnerHelp" },
      { id: "coach-agreement", speaker: "coach", japanese: "はい。条件を満たすことを前提に、段階導入で進めましょう。", reading: "Hai. Jouken o mitasu koto o zentei ni, dankai dounyuu de susumemashou.", helpKey: "scenario.b2CoachAgreementHelp" },
      { id: "learner-summary", speaker: "learner", japanese: "確認します。来月は二拠点で開始し、地方拠点は一か月後に判断します。私は今日、最低利用数を確認します。", reading: "Kakunin shimasu. Raigetsu wa nikyoten de kaishi shi, chihou kyoten wa ikkagetsu-go ni handan shimasu. Watashi wa kyou, saitei riyousuu o kakunin shimasu.", helpKey: "scenario.b2LearnerSummaryHelp" },
      { id: "coach-final", speaker: "coach", japanese: "そのとおりです。条件を満たさない場合は、明日もう一度選択肢を検討しましょう。", reading: "Sono toori desu. Jouken o mitasanai baai wa, ashita mou ichido sentakushi o kentou shimashou.", helpKey: "scenario.b2CoachFinalHelp" },
      { id: "learner-close", speaker: "learner", japanese: "承知しました。条件と結果を記録して、本日中に共有します。", reading: "Shouchi shimashita. Jouken to kekka o kiroku shite, honjitsujuu ni kyouyuu shimasu.", helpKey: "scenario.b2LearnerCloseHelp" },
    ],
  },
  {
    id: "c1-contested-program-recommendation",
    curriculumNodeId: "c1-real-world-scenario",
    stageId: "c1",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.c1Title",
    descriptionKey: "scenario.c1Description",
    turns: [
      { id: "coach-authority", speaker: "coach", japanese: "本日は全社導入の可否について役員会への推奨を作ります。最終決定は役員会です。", reading: "Honjitsu wa zensha dounyuu no kahi ni tsuite yakuinkai e no suishou o tsukurimasu. Saishuu kettei wa yakuinkai desu.", helpKey: "scenario.c1CoachAuthorityHelp" },
      { id: "learner-frame", speaker: "learner", japanese: "承知しました。効果、費用、公平性の根拠を確認し、重大な異論も推奨に残しましょう。", reading: "Shouchi shimashita. Kouka, hiyou, kouheisei no konkyo o kakunin shi, juudai na iron mo suishou ni nokoshimashou.", helpKey: "scenario.c1LearnerFrameHelp" },
      { id: "coach-case", speaker: "coach", japanese: "三拠点では生産性が上がりました。私は来月の全社導入を推奨します。", reading: "Sankyoten de wa seisansei ga agarimashita. Watashi wa raigetsu no zensha dounyuu o suishou shimasu.", helpKey: "scenario.c1CoachCaseHelp" },
      { id: "learner-scope", speaker: "learner", japanese: "改善は重要ですが、三拠点はいずれも大都市です。地方拠点への一般化と長期費用は未確認です。", reading: "Kaizen wa juuyou desu ga, sankyoten wa izure mo daitoshi desu. Chihou kyoten e no ippanka to chouki hiyou wa mikakunin desu.", helpKey: "scenario.c1LearnerScopeHelp" },
      { id: "coach-pressure", speaker: "coach", japanese: "ただ、今期に決めなければ予算を失います。慎重すぎるのではないでしょうか。", reading: "Tada, konki ni kimenakereba yosan o ushinaimasu. Shinchou sugiru no dewa nai deshou ka.", helpKey: "scenario.c1CoachPressureHelp" },
      { id: "learner-reframe", speaker: "learner", japanese: "慎重さの問題ではなく、効果の判断と実施範囲の判断を分けたいと思います。予算期限を守る段階導入は可能です。", reading: "Shinchou-sa no mondai dewa naku, kouka no handan to jisshi hani no handan o waketai to omoimasu. Yosan kigen o mamoru dankai dounyuu wa kanou desu.", helpKey: "scenario.c1LearnerReframeHelp" },
      { id: "coach-dissent", speaker: "coach", japanese: "地方側は、試験対象から外れると準備が遅れると懸念しています。", reading: "Chihou-gawa wa, shiken taishou kara hazureru to junbi ga okureru to kenen shite imasu.", helpKey: "scenario.c1CoachDissentHelp" },
      { id: "learner-package", speaker: "learner", japanese: "では、地方一拠点を含む四拠点で始め、全社向けの準備資料は同時に作る案はいかがでしょうか。", reading: "Dewa, chihou ikkyoten o fukumu yonkyoten de hajime, zensha-muke no junbi shiryou wa douji ni tsukuru an wa ikaga deshou ka.", helpKey: "scenario.c1LearnerPackageHelp" },
      { id: "coach-condition", speaker: "coach", japanese: "費用上限を超えず、二か月後に全社判断できるなら支持します。", reading: "Hiyou jougen o koezu, nikagetsu-go ni zensha handan dekiru nara shiji shimasu.", helpKey: "scenario.c1CoachConditionHelp" },
      { id: "learner-convergence", speaker: "learner", japanese: "四拠点の試験を推奨し、費用上限と二か月後の判断を条件にすることで合意できますか。地方側の懸念も記録します。", reading: "Yonkyoten no shiken o suishou shi, hiyou jougen to nikagetsu-go no handan o jouken ni suru koto de goui dekimasu ka. Chihou-gawa no kenen mo kiroku shimasu.", helpKey: "scenario.c1LearnerConvergenceHelp" },
      { id: "coach-agree", speaker: "coach", japanese: "はい。その条件で推奨します。費用確認は私が金曜日までに行います。", reading: "Hai. Sono jouken de suishou shimasu. Hiyou kakunin wa watashi ga kinyoubi made ni okonaimasu.", helpKey: "scenario.c1CoachAgreeHelp" },
      { id: "learner-close", speaker: "learner", japanese: "確認します。これは最終承認ではなく条件付き推奨です。結果、異論、担当、見直し日を議事録に残します。", reading: "Kakunin shimasu. Kore wa saishuu shounin dewa naku jouken-tsuki suishou desu. Kekka, iron, tantou, minaoshi-bi o gijiroku ni nokoshimasu.", helpKey: "scenario.c1LearnerCloseHelp" },
    ],
  },
  {
    id: "c2-public-risk-mediation",
    curriculumNodeId: "c2-real-world-scenario",
    stageId: "c2",
    durationMinutes: 15,
    mode: "deterministic-fallback",
    reviewStatus: "draft",
    titleKey: "scenario.c2Title",
    descriptionKey: "scenario.c2Description",
    turns: [
      { id: "coach-expert", speaker: "coach", japanese: "検査値は検出限界未満でした。現時点で重大な影響は確認されていません。", reading: "Kensa-chi wa kenshutsu genkai miman deshita. Genjiten de juudai na eikyou wa kakunin sarete imasen.", helpKey: "scenario.c2CoachExpertHelp" },
      { id: "learner-distinction", speaker: "learner", japanese: "確認します。検出限界未満はゼロという意味ではなく、この方法では測定できないほど低いという意味ですね。", reading: "Kakunin shimasu. Kenshutsu genkai miman wa zero to iu imi dewa naku, kono houhou de wa sokutei dekinai hodo hikui to iu imi desu ne.", helpKey: "scenario.c2LearnerDistinctionHelp" },
      { id: "coach-action", speaker: "coach", japanese: "そのとおりです。念のため、対象地域では飲用を控えるよう案内する予定です。", reading: "Sono toori desu. Nen no tame, taishou chiiki de wa inyou o hikaeru you annai suru yotei desu.", helpKey: "scenario.c2CoachActionHelp" },
      { id: "learner-audience", speaker: "learner", japanese: "住民向けには、確認済みの事実、不明点、今する行動、次回更新を分けて説明しましょう。", reading: "Juumin-muke ni wa, kakunin-zumi no jijitsu, fumeiten, ima suru koudou, jikai koushin o wakete setsumei shimashou.", helpKey: "scenario.c2LearnerAudienceHelp" },
      { id: "coach-conflict", speaker: "coach", japanese: "事業者側は『安全』と書きたい一方、住民側は『危険を隠している』と感じています。", reading: "Jigyousha-gawa wa anzen to kakitai ippou, juumin-gawa wa kiken o kakushite iru to kanjite imasu.", helpKey: "scenario.c2CoachConflictHelp" },
      { id: "learner-mediate", speaker: "learner", japanese: "安全か危険かの二択ではなく、何が確認済みで、どの不確実性に対して予防措置を取るかに分けましょう。", reading: "Anzen ka kiken ka no nitaku dewa naku, nani ga kakunin-zumi de, dono futashikasa ni taishite yobou sochi o toru ka ni wakemashou.", helpKey: "scenario.c2LearnerMediateHelp" },
      { id: "coach-error", speaker: "coach", japanese: "先ほどの発表では『影響はない』と伝えてしまいました。", reading: "Sakihodo no happyou de wa eikyou wa nai to tsutaete shimaimashita.", helpKey: "scenario.c2CoachErrorHelp" },
      { id: "learner-correct", speaker: "learner", japanese: "同じ経路で訂正しましょう。『影響なし』ではなく、『現在の検査では重大な影響を確認できていない』です。", reading: "Onaji keiro de teisei shimashou. Eikyou nashi dewa naku, genzai no kensa de wa juudai na eikyou o kakunin dekite inai desu.", helpKey: "scenario.c2LearnerCorrectHelp" },
      { id: "coach-support", speaker: "coach", japanese: "飲用を控える方への代替水は、17時から二か所で配布できます。", reading: "Inyou o hikaeru kata e no daitai-sui wa, juushichiji kara nikasho de haifu dekimasu.", helpKey: "scenario.c2CoachSupportHelp" },
      { id: "learner-public", speaker: "learner", japanese: "では、対象地域、配布場所、支援が必要な方の連絡先を先に示し、原因は調査中と明記します。", reading: "Dewa, taishou chiiki, haifu basho, shien ga hitsuyou na kata no renrakusaki o saki ni shimeshi, genin wa chousa-chuu to meiki shimasu.", helpKey: "scenario.c2LearnerPublicHelp" },
      { id: "coach-update", speaker: "coach", japanese: "次の検査結果は19時に出ます。専門機関が確認後、公表します。", reading: "Tsugi no kensa kekka wa juukuji ni demasu. Senmon kikan ga kakunin-go, kouhyou shimasu.", helpKey: "scenario.c2CoachUpdateHelp" },
      { id: "learner-close", speaker: "learner", japanese: "確認します。予防措置と支援は今開始し、19時に専門機関の確認済み情報を更新します。訂正文にも時刻を付けます。", reading: "Kakunin shimasu. Yobou sochi to shien wa ima kaishi shi, juukuji ni senmon kikan no kakunin-zumi jouhou o koushin shimasu. Teisei-bun ni mo jikoku o tsukemasu.", helpKey: "scenario.c2LearnerCloseHelp" },
    ],
  },
];

export function selectReviewItem(preferredContentIds: string[] = [], stageId?: StageId) {
  return preferredContentIds
    .map((contentId) => reviewItems.find((item) => item.id === contentId))
    .find((item) => item !== undefined)
    ?? reviewItems.find((item) => item.stageId === stageId)
    ?? reviewItems[0];
}

export function selectConversationScenario<T extends ConversationScenario>(stageId: StageId, definitions: readonly T[]): T;
export function selectConversationScenario(stageId: StageId): ConversationScenario;
export function selectConversationScenario<T extends ConversationScenario>(stageId: StageId, definitions: readonly T[] = conversationScenarios): T | ConversationScenario {
  return definitions.find((scenario) => scenario.stageId === stageId)
    ?? definitions[0];
}
