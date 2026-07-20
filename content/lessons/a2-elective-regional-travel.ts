import { defineCommunicationLesson, type CommunicationLessonSeed } from "@/content/lessons/define-communication-lesson";

const a2Lesson = (seed: Omit<CommunicationLessonSeed, "stageId">) => defineCommunicationLesson({ ...seed, stageId: "a2" });

const nodeId = "a2-module-elective-regional-travel";

export const a2RegionalTravelLessons = [
  a2Lesson({
    id: "a2-regional-local-bus", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Board a local bus", canDo: "Confirm destination, fare process, and where to get off on a local bus.",
    input: { japanese: "この バスは たかやまえきへ いきますか。", reading: "Does this bus go to Takayama Station?", note: "Confirm the destination before boarding because route numbers, boarding doors, and payment timing differ." },
    notice: { japanese: "せいりけん　｜　うしろのり　｜　あとばらい", reading: "numbered ticket | board at rear | pay when leaving", note: "Read the vehicle signs and watch local passengers; do not assume a city-wide payment pattern." },
    retrieve: { prompt: "How do you ask whether this bus goes to the station?", answer: "この バスは えきへ いきますか", distractors: ["この バスは えきで ありますか", "えきを バスに しますか"] },
    produce: { prompt: "Ask the driver to tell you at the museum stop", modelAnswer: "はくぶつかんの バスていで おしえてください。" },
    reflect: { japanese: "おりる ときに はらいますか。", reading: "Do I pay when getting off?", note: "Confirm payment timing and accepted methods before the stop where you need to leave." },
  }),
  a2Lesson({
    id: "a2-regional-last-service", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "vocabulary"], title: "Check the last connection", canDo: "Find the final service and verify that a planned connection is possible.",
    input: { japanese: "さいしゅうバスは 18じ40ぷんです。でんしゃから のりかえられますか。", reading: "The last bus is at 18:40. Can I connect from the train?", note: "The last departure, arrival platform, and transfer time all matter in areas with infrequent service." },
    notice: { japanese: "最終　｜　終点　｜　乗り換え", reading: "last service | terminal stop | transfer", note: "Do not confuse the last service with the terminal station or the last stop on one route." },
    retrieve: { prompt: "Which word identifies the last service?", answer: "最終", distractors: ["始発", "終点"] },
    produce: { prompt: "Ask whether you can make the six-forty bus", modelAnswer: "6じ40ぷんの バスに まにあいますか。" },
    reflect: { japanese: "まにあわない ばあい、ほかの ほうほうは ありますか。", reading: "If I cannot make it, is there another option?", note: "Ask about a safe alternative before committing to a connection with no later service." },
  }),
  a2Lesson({
    id: "a2-regional-weather-disruption", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "reading", "interaction", "pragmatics"], title: "Respond to weather disruption", canDo: "Understand a weather-related suspension and ask when and where to obtain an update.",
    input: { japanese: "おおゆきの ため、バスは うんきゅうです。", reading: "Because of heavy snow, the bus service is cancelled.", note: "Reason plus service status gives the immediate fact. The reopening time may be unknown." },
    notice: { japanese: "運休　｜　欠航　｜　通行止め", reading: "service cancelled | flight/ferry cancelled | road closed", note: "Different transport modes use different status terms, but each requires an alternative or updated check." },
    retrieve: { prompt: "Which status means the service is cancelled?", answer: "運休", distractors: ["運転再開", "通常通り"] },
    produce: { prompt: "Ask when the next update will be available", modelAnswer: "つぎの じょうほうは いつ わかりますか。" },
    reflect: { japanese: "きょう いどうするのは あんぜんですか。", reading: "Is it safe to travel today?", note: "Prioritize official safety guidance over completing the itinerary." },
  }),
  a2Lesson({
    id: "a2-regional-reroute", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "reading"], title: "Build an alternative route", canDo: "State the destination and constraints and confirm a multi-step alternative route.",
    input: { japanese: "まつもとへ いきたいですが、この せんは うごいていません。べつの ルートは ありますか。", reading: "I want to go to Matsumoto, but this line is not running. Is there another route?", note: "Lead with the destination and blocked route so staff can propose a relevant alternative." },
    notice: { japanese: "ながのまで いって、そこで バスに のりかえます。", reading: "Go as far as Nagano, then transfer to a bus there.", note: "Repeat each transfer point and mode separately, then check total arrival time." },
    retrieve: { prompt: "Which question asks for another route?", answer: "べつの ルートは ありますか", distractors: ["この ルートは いくらですか", "べつの へやを おねがいします"] },
    produce: { prompt: "Repeat back: train to Nagano, then bus", modelAnswer: "ながのまで でんしゃで いって、そこで バスですね。" },
    reflect: { japanese: "きょうじゅうに つけますか。", reading: "Can I arrive within today?", note: "State the arrival constraint explicitly; the shortest route may still miss the real need." },
  }),
  a2Lesson({
    id: "a2-regional-rural-lodging", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Coordinate rural lodging access", canDo: "Confirm pickup, meal, arrival, and access conditions for lodging outside a transport hub.",
    input: { japanese: "えきから そうげいは ありますか。6じごろ つく よていです。", reading: "Is there a pickup from the station? I expect to arrive around six.", note: "Small properties may coordinate transport and meals around a specific arrival window." },
    notice: { japanese: "送迎　｜　夕食の最終時間　｜　門限", reading: "pickup/drop-off | latest dinner time | curfew", note: "Confirm deadlines before travel; late arrival can affect access and meals." },
    retrieve: { prompt: "How do you ask whether station pickup is available?", answer: "えきから そうげいは ありますか", distractors: ["えきを そうげいしますか", "そうげいは なんばんせんですか"] },
    produce: { prompt: "Say that your arrival changed to seven", modelAnswer: "とうちゃくが 7じごろに かわりました。だいじょうぶですか。" },
    reflect: { japanese: "おくれる ばあいは、どこに れんらくしますか。", reading: "If I am late, where should I contact you?", note: "Save the property’s contact method before entering an area with limited connectivity." },
  }),
  a2Lesson({
    id: "a2-regional-stranded-repair", curriculumNodeId: nodeId, durationMinutes: 25,
    skillIds: ["listening", "speaking", "interaction", "pragmatics"], title: "Recover when stranded", canDo: "Explain that transport has ended and ask for a safe, feasible next step.",
    input: { japanese: "さいしゅうバスに まにあいませんでした。ここから いける ほうほうは ありますか。", reading: "I missed the last bus. Is there a way to get there from here?", note: "State what ended, current location, destination, and any time or accessibility constraint." },
    notice: { japanese: "タクシーを よべますか　｜　ちかくに とまれますか", reading: "Can a taxi be called? | Can I stay nearby?", note: "A safe overnight option can be better than an expensive or unsafe improvised journey." },
    retrieve: { prompt: "Which turn explains missing the final bus?", answer: "さいしゅうバスに まにあいませんでした", distractors: ["さいしゅうバスが はやいです", "バスを さいしゅうに します"] },
    produce: { prompt: "Ask whether a taxi can be called to this location", modelAnswer: "ここに タクシーを よべますか。" },
    reflect: { japanese: "あんぜんな ばしょで まちたいです。", reading: "I want to wait in a safe place.", note: "Make safety and shelter explicit when the transport problem cannot be resolved immediately." },
  }),
];
