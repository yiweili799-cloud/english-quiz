// 期中考试原题题库（共 35 题：词汇单选 10 题 + 快速阅读 10 题 + 仔细阅读 15 题）
// 已清理原复制文本中的选项标签粘连与冗余前缀

window.MIDTERM_SECTIONS = [
  {
    id: "mt-vocab",
    title: "词汇单选",
    subtitle: "Q1–Q10 · 四选一（含原卷答案与补充辨析）",
    count: 10
  },
  {
    id: "mt-fast",
    title: "快速阅读（段落匹配 & 是非题）",
    subtitle: "Q11–Q20 · 层级防控返回办公室",
    passageId: "mt-fast",
    count: 10
  },
  {
    id: "mt-r1",
    title: "仔细阅读 1 · 科技与语言",
    subtitle: "Q21–Q25 · Because Internet / 英语与冰岛语",
    passageId: "mt-r1",
    count: 5
  },
  {
    id: "mt-r2",
    title: "仔细阅读 2 · 古代建筑技术",
    subtitle: "Q26–Q30 · 夯土 CSRE 与中国斗拱",
    passageId: "mt-r2",
    count: 5
  },
  {
    id: "mt-r3",
    title: "仔细阅读 3 · 自动驾驶与老年人",
    subtitle: "Q31–Q35 · FLOURISH 项目",
    passageId: "mt-r3",
    count: 5
  }
];

window.MIDTERM_PASSAGES = {
  "mt-fast": {
    title: "快速阅读 · Hierarchy of Controls for Returning to Offices",
    paragraphs: [
      "[I] Approaches to controlling the spread of and damage from the virus include a combination of widescale testing, and periodic isolation and quarantine. Some cities and regions will begin re-populating their buildings over the next few weeks, and some will likely be hit with repeated cycles of social distancing. In either case, as employees return to offices, there is a framework companies can deploy to keep people safe without crippling their businesses and our economy.",
      "[II] First, we all have to understand—and communicate to employees—that there is no such thing as zero risk. The goal is to minimize risk, and we can get there using a layered defense approach by applying what is known in public health as the hierarchy of controls. The hierarchy of controls is how the field of occupational health thinks about protecting workers from any hazard—biological, chemical, or otherwise. There are five types of controls, moving from the most effective at the bottom to the least effective at the top.",
      "[III] The first, and most effective control, is to minimize social interaction. Of course, you could keep everyone 100% safe by keeping them at home for the near future. But this will come at a great cost to your company and the economy. In time, you will need to begin re-populating your building. This means you will be accepting some degree of risk.",
      "[IV] This brings us to the second level of the pyramid. Evaluate critical, core workers who need to be onsite and create work teams that can be physically isolated from one another. That way, if one employee gets sick and their close contacts need to self-quarantine, you can shut down that one group for two weeks without shutting down your entire company.",
      "[V] The next step is to boost your building’s defenses against disease. This means immediately enacting some key healthy building strategies. At the room level, consider using portable air purifiers and looking into new technologies like touchless entryways, elevators, sinks, and toilet flushes. In addition, having an enhanced disinfection protocol in place that clearly spells out the locations, timing, and frequency of cleaning is critical, as well as training cleaning staff on these new procedures.",
      "[VI] Here, the big picture focus should be on de-densifying your buildings and maintaining social distancing. You can do this through both time and space. By limiting who comes to your office, you’ve already taken one step. You can do more by getting clever with your scheduling. Consider extending operating hours and asking employees to come in shifts. Running a two-shift operation—say, six am to 12 pm, and one pm to seven pm with an hour of deep cleaning in between, instantly cuts the occupant density by half. Not everyone needs to arrive right at the start of their shift. Staggering (使错开) arrival and departure times, even by 10 minutes, can prevent traffic jams at the elevators and common areas. Another option is to alternate work-from-home and office days, using A/B days, so that only half your company is in the building on any one day. This tactic also mitigates (缓解) exposure to rush hour crunches in public transportation.",
      "[VII] The last, and least effective control measure, is personal protective equipment. Employees should be wearing a mask on their way to and from work, and also as they enter the building and walk through common areas and take the elevators. Wearing a mask protects others and the wearer.",
      "[VIII] Finally, remember that no one control strategy is sufficient. You have to think about this in terms of a layered defense, doing everything you can to minimize the risk."
    ],
    translation: [
      "[I] 控制病毒传播及其造成损害的措施，包括大规模检测与定期隔离、检疫相结合。未来几周，一些城市和地区将开始让人员重新回到办公楼，而一些地区可能会反复经历保持社交距离的周期。无论哪种情况，随着员工重返办公室，企业都可以采用一套框架，在不让企业瘫痪、不拖累整体经济的前提下保障人员安全。",
      "[II] 首先，我们所有人都必须理解——并向员工传达——不存在所谓零风险。目标是使风险最小化，而我们可以通过层层设防的方法来做到这一点，即运用公共卫生领域所称的“控制层级”。控制层级是职业健康领域思考如何保护劳动者免受任何危害（生物的、化学的或其他危害）的方式。控制措施共有五类，按有效性从最有效的底层到最无效的顶层依次排列。",
      "[III] 第一类也是最有效的控制措施，是尽量减少社交互动。当然，在不久的将来让所有人都待在家里，可以使每个人 100% 安全。但这会让你的公司和经济付出巨大代价。假以时日，你需要开始让人员重新回到办公楼。这意味着你将接受一定程度的风险。",
      "[IV] 这就把我们带到金字塔的第二层。评估哪些关键的核心员工需要到岗，并组建可以彼此在物理上隔离的工作团队。这样，如果一名员工生病、其密切接触者需要自我隔离，你只需让那一个团队停工两周，而不必让整个公司停摆。",
      "[V] 下一步是加强建筑抵御疾病的能力。这意味着立即实施一些关键的健康建筑策略。在房间层面，可以考虑使用移动式空气净化器，并研究免接触出入口、电梯、水龙头和马桶冲水等新技术。此外，制定强化的消毒规程、明确规定清洁的位置、时间和频率至关重要，同时还要就这些新规程对保洁人员进行培训。",
      "[VI] 在这里，总体重点应当是降低建筑内的人员密度并保持社交距离。你可以从时间和空间两方面做到这一点。通过限制进入办公室的人员，你已经迈出了一步。还可以通过巧妙安排日程做得更多。考虑延长办公时间，让员工分班到岗。实行两班制——比如早上六点到中午十二点，下午一点到晚上七点，中间留出一小时进行深度清洁——就能立刻把楼内人员密度降低一半。并非所有人都需要在班次开始时到岗。把到达和离开的时间错开（使错开），哪怕只错开 10 分钟，也能避免电梯和公共区域拥堵。另一种选择是采用 A/B 日轮流居家办公和到办公室上班，这样每天只有一半员工在楼里。这一策略还能缓解（缓解）在公共交通早晚高峰中暴露于拥挤的风险。",
      "[VII] 最后一类，也是最无效的控制措施，是个人防护装备。员工在上下班途中，以及进入大楼、穿过公共区域和乘坐电梯时，都应佩戴口罩。佩戴口罩既保护他人，也保护佩戴者。",
      "[VIII] 最后，请记住，没有任何一种单一的控制策略是足够的。你必须从层层设防的角度来考虑，尽其所能把风险降到最低。"
    ]
  },
  "mt-r1": {
    title: "仔细阅读 1 · Technology and Language",
    paragraphs: [
      "What is technology doing to language? Many assume the answer is simple: ruining it. Kids can no longer write except in text-speak. Grammar is going to the dogs. The ability to compose thoughts longer than a tweet is waning.",
      "Language experts tend to resist that gloom, noting that there is little proof that speech is really degenerating: kids may say “LOL” (laugh out loud) sometimes, but this is a marginal phenomenon. Nor is formal writing falling apart. Sentences like “OMG (Oh My God) William teh Conqueror pwned (owned) Harold at Hastings in 1066!” tend to be written by middle-aged columnists trying to imitate children’s supposed habits. A study by Cambridge Assessment, a British exam-setter, found almost no evidence for text-speak in students’ writing.",
      "Fortunately, the story of language and the Internet has attracted more serious analysts, too. Now Gretchen McCulloch, a language blogger and journalist—and herself of the generation that grew up with the Internet—joins them with a new book, Because Internet. Rather than obsessing about what the Internet is doing to language, it largely focuses on what can be learned about language from the Internet. Biologists grow bacteria in a Petri dish partly because of those organisms’ short lifespans: they are born and reproduce so quickly that studies over many generations can be done in a reasonably short period. Studying language online is a bit like that: trends appear and disappear, platforms rise and fall, and these let linguists observe dynamics that would otherwise take too much time.",
      "For example, why do languages change? A thousand years ago, early versions of English and Icelandic were closely related, possibly even mutually intelligible (可理解的). English has since evolved hugely, and Icelandic, far less. Linguists have studied the relative effects of strong ties (friends, family) and weaker acquaintanceships in such patterns, assuming that small communities would host more stable languages. A computer simulation (模拟) proved that a mix of strong and weak ties—close-knit groups existing in a larger sea—allowed language-change “leaders” to spread updates to the wider population. Twitter combines strong and weak ties—and sure enough, drives more language change than Facebook, which is more dominated by strong ties. That, in turn, helps explain the conservatism of Icelandic (more like Facebook) and the mutability of English (more like Twitter)."
    ],
    translation: [
      "科技正在对语言做什么？许多人以为答案很简单：毁掉它。孩子们除了网络用语已经不会写别的了。语法正一塌糊涂。组织比一条推文更长的思想的能力正在衰退。",
      "语言专家往往抵制这种悲观论调，他们指出几乎没有证据表明语言真的在退化：孩子们有时可能会说“LOL”（笑出声），但这只是边缘现象。正式写作也没有分崩离析。像“天哪（Oh My God），征服者威廉在 1066 年的黑斯廷斯战役中把（打败了）哈罗德给灭了！”这样的句子，往往是中年专栏作家为了模仿孩子们所谓的习惯而写的。英国考试机构剑桥测评（Cambridge Assessment）的一项研究发现，学生写作中几乎找不到网络短信体的证据。",
      "幸运的是，语言与互联网的故事也吸引了更严肃的分析者。如今，语言博主兼记者格雷琴·麦卡洛克（Gretchen McCulloch）——她本人就是伴随互联网长大的一代——带着新书《因为互联网》（Because Internet）加入了他们的行列。这本书没有纠缠于互联网正在对语言做什么，而主要关注能从互联网中学到关于语言的什么。生物学家在培养皿里培养细菌，部分原因是这些生物寿命很短：它们出生并繁殖得如此之快，以至于对许多代的研究可以在相当短的时间内完成。在线研究语言有点类似：趋势出现又消失，平台兴起又衰落，这些让语言学家得以观察到原本需要太长时间才能观察到的动态。",
      "例如，语言为什么会变化？一千年前，早期形态的英语和冰岛语关系密切，甚至可能可以互通（可理解的）。此后英语发生了巨大的演变，而冰岛语的变化则小得多。语言学家研究了强联系（朋友、家人）与较弱的熟人关系在这类模式中的相对作用，并假设小社区会孕育更稳定的语言。一项计算机模拟（模拟）证明，强联系与弱联系混合存在——紧密的小群体存在于更大的整体之中——使语言变化的“领头者”能够把新变化传播给更广泛的人群。推特兼具强联系和弱联系——果不其然，它推动的语言变化比脸书更多，而脸书由强联系主导得更多。这反过来有助于解释冰岛语的保守性（更像脸书）和英语的易变性（更像推特）。"
    ]
  },
  "mt-r2": {
    title: "仔细阅读 2 · Reinterpreting Ancient Construction Techniques",
    paragraphs: [
      "While technology and construction have progressed rapidly in recent years, allowing structures to be built taller and faster than ever, remnants (遗迹) of colossal ancient monuments remind us that construction techniques from as long as hundreds of years ago had enormous merit as well. In fact, many of the innovations of antiquity serve as foundations of modern construction, with the Roman invention of concrete serving as a cogent example. Other essential ancient construction techniques, such as the arch and the dome, are now often considered stylistic flourishes, with designs like the Met Opera House reinterpreting classical typologies in a modern context. Yet perhaps the most relevant reinterpretations of ancient construction today are those that do so in the interest of sustainability, renouncing high-energy modern construction methods in favor of older, more natural techniques.",
      "These reinterpretations have taken many different forms, ranging from the revived use of ancient materials to renewing ancient construction techniques. For example, a new type of rammed earth construction reimagines ancient sustainability from a material standpoint, transforming traditional rammed earth into the stronger cement-stabilized rammed earth (CSRE). Originally consisting of soil, water, and a natural stabilizer (animal urine, animal blood, plant fibers, or bitumen), rammed earth construction has existed for centuries, having been used in ancient monumental projects like the Great Wall and Alhambra. However, CSRE mixes soil, water, and cement instead, improving the material’s strength by orders of magnitude. CSRE is also more economical than many other more common building materials, making it a sustainable option for affordable housing as well. The Xi’an University of Architecture and Technology has explored using CSRE to help rural communities to build new houses.",
      "However, ancient construction materials and techniques are not only valued for their sustainability—building methods like the ancient Chinese dougong may be thousands of years old, but continue to be reinvented today for different structural and aesthetic needs. Consisting of a wooden bracketing system that once supported overhanging pagoda eaves without the need for nails, this technique has been used to design the unconventional Café Kureon by contemporary architects like Kengo Kuma. Similarly, contemporary architect He Jingtang utilized dougong to design the enormous and outward-expanding China Art Museum, which relies on the technique’s structural qualities to produce the building’s extraordinary tiered roof. Although dougong is an ancient construction method, contemporary architects continue to invent new ways of using this technique today.",
      "With the field of architecture necessarily experiencing a kind of reinvention in light of the ongoing climate crisis, some innovators have looked back to the past searching for successful and sustainable alternatives to common contemporary construction methods. Although many of these techniques rely on the small-scale use of local materials, it is possible that ancient construction methods may be applicable to large-scale structures as well. As reinventions of old techniques, these changes do not necessarily constitute a step backward, but may indicate a more eco-conscious future instead."
    ],
    translation: [
      "尽管近年来技术和建筑发展迅速，使建筑物能够建得比以往更高、更快，但巨大古代遗迹的残留（遗迹）提醒我们，早在数百年前就有的建筑技术同样具有巨大的价值。事实上，许多古代的创新构成了现代建筑的基础，罗马人发明混凝土就是一个有说服力的例子。其他重要的古代建筑技术，如拱和穹顶，如今常被视为风格上的装饰，像大都会歌剧院这样的设计就在现代语境中重新诠释了古典类型。然而，今天对古代建筑最相关的重新诠释，或许要数那些出于可持续性考虑的诠释——它们摒弃高耗能的现代建筑方法，转而采用更古老、更自然的技术。",
      "这些重新诠释采取了多种不同的形式，从重新使用古代材料到更新古代建筑技术，不一而足。例如，一种新型夯土建筑从材料的角度重新构想了古代的可持续性，将传统夯土转变为强度更高的水泥稳定夯土（CSRE）。夯土建筑最初由土、水和天然稳定剂（动物尿液、动物血液、植物纤维或沥青）组成，已经存在了数百年，曾被用于长城和阿尔罕布拉宫等古代宏伟工程。然而，CSRE 改用土、水和水泥混合，使材料强度提高了几个数量级。CSRE 也比许多其他更常见的建筑材料更经济，这使它也成为经济适用房的一种可持续选择。西安建筑科技大学已探索利用 CSRE 帮助农村社区建造新住房。",
      "然而，古代建筑材料和技术的价值并不仅仅在于其可持续性——像中国古代斗拱这样的建造方法可能有数千年的历史，但如今仍在为不同的结构和审美需求而被不断重新发明。斗拱由一套木制托架系统组成，曾经无需钉子就能支撑宝塔外挑的屋檐；当代建筑师隈研吾（Kengo Kuma）等人已运用这一技术设计了别具一格的“咖啡馆 Kureon”（Café Kureon）。同样，当代建筑师何镜堂利用斗拱设计了体量巨大、向外舒展的中华艺术宫（China Art Museum），该建筑正是依靠斗拱的结构特性营造出非凡的层叠式屋顶。尽管斗拱是一种古老的建造方法，当代建筑师今天仍在不断发明使用这一技术的新方式。",
      "面对持续的气候危机，建筑领域必然要经历某种重塑，一些创新者因此回望过去，为常见的当代建造方法寻找成功且可持续的替代方案。尽管这些技术中有许多依赖本地材料的小规模使用，但古代建造方法也有可能适用于大型结构。作为对古老技术的重新发明，这些变化未必意味着倒退，反而可能预示着一个更具生态意识的未来。"
    ],
    highlights: ["renouncing"]
  },
  "mt-r3": {
    title: "仔细阅读 3 · Self-driving Cars and Older Adults",
    paragraphs: [
      "The introduction of self-driving cars could have a major impact on how older adults go about their daily lives. It is hoped these cars will help reduce the social isolation and loneliness we often experience as we get older. Additionally, this technology has the potential to enable a greater level of independence for disabled people, both those with visible disabilities and those with non-visible disabilities.",
      "In fact, connectivity and driver-assistance features are already common in cars. Today, vehicles can connect to the Internet to provide drivers with information on road, traffic and weather conditions. They can also take over limited parts of the driving task, for example using advanced emergency braking to help avoid collisions and adaptive cruise control to increase fuel efficiency and reduce driver fatigue.",
      "FLOURISH is a research and development project looking at how driverless vehicles can help people who are less able to travel. It adopted a user-centred approach to design and development, with the needs of older adults being the focus of their work. Several trials with older adults have been held over the past three years using simulated environments and self-driving pods, similar to cars.",
      "Mervyn Kohler, an Age UK spokesman, who has contributed to discussions about mobility and older people for the last 30 years, believes FLOURISH’s approach will be key to the positive impact self-driving cars have on older adults. According to him, there is obviously a connection between loneliness and mobility. If someone is finding it difficult to get around, the quality of life is going to be lower. Therefore, they’ve got to help older people get out and about, and this points expressly to the idea of driverless cars.",
      "He adds that FLOURISH is important because it has particularly worked with older people to help develop the technology. “We’ve heard from older people: ‘I find it difficult to use the computer with my bad arthritis (关节炎) and my poor eyesight and so on and so forth.’ So, if we can provide them with a voice recognition way of controlling their journey, that is probably a good idea.” said he.",
      "Driverless cars will bring huge social inclusion benefits for older adults and those with mobility-related conditions. Tracey Poole, FLOURISH’s project manager and transport planning specialist, stresses that they believe FLOURISH is the only project to focus on the impact of driverless cars on older adults. Furthermore, the project’s connectivity findings will also help the users of the future to make real-time journey decisions, responding to live information. Not only will these vehicles be more inclusive; they will also be safer, more efficient and more environmentally friendly."
    ],
    translation: [
      "自动驾驶汽车的引入可能会对老年人如何度过日常生活产生重大影响。人们希望这些汽车有助于减少我们随着年龄增长而常常经历的社会隔离和孤独感。此外，这项技术有可能让残障人士——无论是可见残障还是不可见残障的人士——获得更大程度的独立性。",
      "事实上，联网功能和驾驶辅助功能在汽车中已经十分普遍。如今，车辆可以连接互联网，为驾驶员提供道路、交通和天气状况信息。它们还能接管驾驶任务中的有限部分，例如利用先进的紧急制动帮助避免碰撞，以及利用自适应巡航控制提高燃油效率、减轻驾驶员疲劳。",
      "FLOURISH 是一个研发项目，旨在研究无人驾驶车辆如何帮助出行能力较弱的人群。该项目在设计与开发中采用了以用户为中心的方法，将老年人的需求作为工作的重点。过去三年里，项目利用模拟环境和类似汽车的自动驾驶舱（self-driving pods），开展了多项针对老年人的试验。",
      "英国老龄协会（Age UK）发言人默文·科勒（Mervyn Kohler）在过去 30 年里一直参与有关出行与老年人问题的讨论，他认为 FLOURISH 的做法将是自动驾驶汽车对老年人产生积极影响的关键。在他看来，孤独与出行能力之间显然存在联系。如果一个人觉得出行困难，生活质量就会降低。因此，必须帮助老年人走出家门、四处活动，而这正明确指向了无人驾驶汽车这一设想。",
      "他补充说，FLOURISH 之所以重要，是因为它特别与老年人合作，帮助他们参与这项技术的开发。“我们听到老年人说：‘我有关节炎（关节炎），视力也不好，诸如此类，用电脑很困难。’所以，如果我们能给他们提供一种语音识别的方式来控制行程，那大概是个好主意。”他说。",
      "无人驾驶汽车将为老年人以及有出行相关障碍的人士带来巨大的社会包容效益。FLOURISH 项目经理兼交通规划专家特蕾西·普尔（Tracey Poole）强调，他们相信 FLOURISH 是唯一一个关注无人驾驶汽车对老年人影响的项目。此外，该项目在联网方面的研究成果还将帮助未来的用户根据实时信息做出实时的出行决策。这些车辆不仅将更具包容性，还将更安全、更高效、更环保。"
    ],
    highlights: ["social inclusion"]
  }
};

const FAST_MATCH_OPTIONS = [
  "Creating physically isolated work teams",
  "Personal protective equipment",
  "Work-from-home policies",
  "Administrative controls",
  "Engineering controls in spaces",
  "Minimizing exposure"
];

const FAST_MATCH_TRANSLATIONS = [
  "建立物理隔离的工作团队",
  "个人防护装备",
  "居家办公政策",
  "行政/管理控制措施",
  "建筑空间的工程控制措施",
  "减少接触/暴露"
];

const TF_OPTIONS = ["True", "False", "Not mentioned"];
const TF_TRANSLATIONS = ["正确（与原文相符）", "错误（与原文不符）", "未提及（原文未说明）"];

window.MIDTERM_QUESTIONS = [
  // ================= Part 1: 词汇选择 (1-10) =================
  {
    id: "mt-1",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 1,
    sentence: "The champion is ____ and speaks highly of the runner-up of the competition at the press conference.",
    fixedOptions: ["curious", "humble", "modest", "cautious"],
    optionTranslations: ["adj. 好奇的", "adj. 谦逊的，虚心的", "adj. 谦虚的，不张扬的", "adj. 谨慎的，小心的"],
    answer: "humble",
    answerLetter: "B",
    pos: "adj.",
    meaning: "谦逊的，虚心的",
    translation: "这位冠军非常谦逊，在新闻发布会上高度赞扬了比赛的亚军。",
    note: "原卷参考答案：B（humble）。curious 好奇的；modest 谦虚的（与 humble 词义相近，考试请牢记原卷答案 humble）；cautious 谨慎的。"
  },
  {
    id: "mt-2",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 2,
    sentence: "Participation in sports can make a person become ____ in manners.",
    fixedOptions: ["generous", "graceful", "envious", "arrogant"],
    optionTranslations: ["adj. 慷慨的，大方的", "adj. 优雅的，得体的", "adj. 嫉妒的，羡慕的", "adj. 傲慢的，自大的"],
    answer: "graceful",
    answerLetter: "B",
    pos: "adj.",
    meaning: "优雅的，得体的",
    translation: "参加体育运动能使一个人在举止上变得得体优雅。",
    note: "原卷参考答案：B（graceful）。generous 慷慨的；envious 嫉妒的；arrogant 傲慢的。"
  },
  {
    id: "mt-3",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 3,
    sentence: "The captain of the local baseball team is a ____ person who can forgive the players’ unintentional mistakes all the time.",
    fixedOptions: ["general", "generous", "prominent", "considerate"],
    optionTranslations: ["adj. 一般的，普遍的", "adj. 宽宏大量的，慷慨的", "adj. 杰出的，显著的", "adj. 体贴的，周到的"],
    answer: "generous",
    answerLetter: "B",
    pos: "adj.",
    meaning: "宽宏大量的，慷慨的",
    translation: "当地棒球队的队长是个宽宏大量的人，总能原谅队员们无心的失误。",
    note: "原卷参考答案：B（generous）。forgive the players’ unintentional mistakes 呼应“宽容大度（generous）”。general 一般的；prominent 杰出的；considerate 体贴的。"
  },
  {
    id: "mt-4",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 4,
    sentence: "It is advisable for young people to gain ____ skills through participating in team sports.",
    fixedOptions: ["critical", "prominent", "demanding", "considerable"],
    optionTranslations: ["adj. 至关重要的，关键的", "adj. 杰出的，著名的", "adj. 要求高的，苛刻的", "adj. 相当大的，可观的"],
    answer: "critical",
    answerLetter: "A",
    pos: "adj.",
    meaning: "至关重要的，关键的",
    translation: "年轻人通过参加团队运动来获得关键技能是明智的。",
    note: "原卷参考答案：A（critical）。critical skills（关键技能）；prominent 显著的/著名的；demanding 要求高的；considerable 相当大的（多修饰数量）。"
  },
  {
    id: "mt-5",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 5,
    sentence: "Young athletes need a(n) ____ amount of personal experience to truly understand the value of hardship.",
    fixedOptions: ["considerate", "considering", "considerable", "consideration"],
    optionTranslations: ["adj. 体贴的，周到的", "prep./conj. 考虑到", "adj. 相当大的，可观的", "n. 考虑，体谅"],
    answer: "considerable",
    answerLetter: "C",
    pos: "adj.",
    meaning: "相当大的，可观的",
    translation: "年轻运动员需要相当多的个人经历，才能真正理解艰辛的价值。",
    note: "原卷参考答案：C（considerable）。高频搭配 a considerable amount of（大量的）；注意与 considerate（体贴的）区分！"
  },
  {
    id: "mt-6",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 6,
    sentence: "The college campus enjoys the ____ of being the most beautiful in the city.",
    fixedOptions: ["distinction", "distinct", "distinguish", "difference"],
    optionTranslations: ["n. 殊荣，声望；区别", "adj. 明显的，截然不同的", "v. 区分，辨别", "n. 差异，不同"],
    answer: "distinction",
    answerLetter: "A",
    pos: "n.",
    meaning: "殊荣，声望，杰出地位",
    translation: "这所大学校园享有本市最美校园的美誉（殊荣）。",
    note: "原卷参考答案：A（distinction）。固定搭配 enjoy the distinction of doing sth.（享有……的殊荣/声誉）。distinct (adj.)；distinguish (v.)；difference (n. 差异)。"
  },
  {
    id: "mt-7",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 7,
    sentence: "Her efforts were ____ with huge success in her career.",
    fixedOptions: ["awarded", "rewarded", "paid", "praised"],
    optionTranslations: ["v. 授予，颁发（奖项）", "v. 回报，酬报（付出）", "v. 支付，付给", "v. 表扬，赞扬"],
    answer: "rewarded",
    answerLetter: "B",
    pos: "v.",
    meaning: "回报，酬报",
    translation: "她的努力得到了事业上巨大成功的回报。",
    note: "原卷参考答案：B（rewarded）。搭配 be rewarded with ...（获得……作为回报）。reward 强调对努力/付出的回报；award 强调官方授予奖项。"
  },
  {
    id: "mt-8",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 8,
    sentence: "The scientist received a(n) ____ at the academic conference, due to his magnificent achievement in medicine.",
    fixedOptions: ["award", "praise", "reward", "forward"],
    optionTranslations: ["n. 奖项，奖品", "n. 表扬，赞誉", "n. 回报，酬劳", "adv./adj. 向前；向前的"],
    answer: "award",
    answerLetter: "A",
    pos: "n.",
    meaning: "奖项，奖品",
    translation: "由于在医学上的杰出成就，这位科学家在学术会议上获得了一个奖项。",
    note: "原卷参考答案：A（award）。对比第 7 题：学术会议颁发的“奖项”用 award；因付出获得的“回报”用 reward。"
  },
  {
    id: "mt-9",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 9,
    sentence: "The world record of this event was ____ by an Asian athlete last month.",
    fixedOptions: ["smash", "smashing", "smashed", "smashes"],
    optionTranslations: ["v. 打破（原形）", "v. 打破（现在分词）", "v. 打破（过去式/过去分词）", "v. 打破（第三人称单数）"],
    answer: "smashed",
    answerLetter: "C",
    pos: "v.",
    meaning: "打破（纪录）",
    translation: "上个月，一位亚洲运动员打破了这个项目的世界纪录。",
    note: "原卷参考答案：C（smashed）。被动语态 was + 过去分词 smashed（by an Asian athlete 提示被动）。"
  },
  {
    id: "mt-10",
    source: "midterm",
    section: "mt-vocab",
    sectionLabel: "期中 · 词汇单选",
    num: 10,
    sentence: "He is an indecisive and timid guy, so don’t send him on such a(n) ____ assignment!",
    fixedOptions: ["tough", "cough", "craft", "embarrassing"],
    optionTranslations: ["adj. 棘手的，艰巨的", "n./v. 咳嗽", "n. 工艺，手艺", "adj. 令人尴尬的"],
    answer: "tough",
    answerLetter: "A",
    pos: "adj.",
    meaning: "棘手的，艰巨的",
    translation: "他是一个优柔寡断又胆小的人，所以别派他去执行这么艰巨的任务！",
    note: "原卷参考答案：A（tough）。tough assignment（艰巨/棘手的任务）；cough 咳嗽；craft 工艺；embarrassing 令人尴尬的。"
  },

  // ================= Part 2: 快速阅读 (11-20) =================
  {
    id: "mt-11",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读",
    passageId: "mt-fast",
    highlightPara: "[III]",
    num: 11,
    sentence: "请为 [III] 段选择最匹配的小标题：",
    fixedOptions: FAST_MATCH_OPTIONS,
    optionTranslations: FAST_MATCH_TRANSLATIONS,
    answer: "Minimizing exposure",
    answerLetter: "F",
    pos: "匹配",
    meaning: "减少接触/暴露",
    translation: "对应第 [III] 段主旨：减少社交互动（减少暴露）。",
    note: "根据上一段最后一句可知，接下来的段落将介绍五种控制病毒传播的方法。该段首先介绍了第一种方法，也是最有效的方法，即减少社交活动。"
  },
  {
    id: "mt-12",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读",
    passageId: "mt-fast",
    highlightPara: "[IV]",
    num: 12,
    sentence: "请为 [IV] 段选择最匹配的小标题：",
    fixedOptions: FAST_MATCH_OPTIONS,
    optionTranslations: FAST_MATCH_TRANSLATIONS,
    answer: "Creating physically isolated work teams",
    answerLetter: "A",
    pos: "匹配",
    meaning: "建立物理隔离的工作团队",
    translation: "对应第 [IV] 段主旨：创建彼此物理隔离的工作团队。",
    note: "该段介绍了控制病毒传播的第二种方法，即可评估需要在公司办公的核心员工，并组建彼此隔离的工作团队，这样，当某位员工生病时，仅仅其所在的团队隔离两周，而不是整个公司停工。"
  },
  {
    id: "mt-13",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读",
    passageId: "mt-fast",
    highlightPara: "[V]",
    num: 13,
    sentence: "请为 [V] 段选择最匹配的小标题：",
    fixedOptions: FAST_MATCH_OPTIONS,
    optionTranslations: FAST_MATCH_TRANSLATIONS,
    answer: "Engineering controls in spaces",
    answerLetter: "E",
    pos: "匹配",
    meaning: "空间工程控制措施",
    translation: "对应第 [V] 段主旨：加强建筑空间的工程防控措施。",
    note: "该段介绍了第三种控制病毒传播的方法，即加强对建筑物的管理以抵御疾病，并从技术、布置等方面详细介绍了室内病毒防控措施。"
  },
  {
    id: "mt-14",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读",
    passageId: "mt-fast",
    highlightPara: "[VI]",
    num: 14,
    sentence: "请为 [VI] 段选择最匹配的小标题：",
    fixedOptions: FAST_MATCH_OPTIONS,
    optionTranslations: FAST_MATCH_TRANSLATIONS,
    answer: "Administrative controls",
    answerLetter: "D",
    pos: "匹配",
    meaning: "行政/管理控制措施",
    translation: "对应第 [VI] 段主旨：通过排班、错峰、轮岗等行政规定控制人员密度。",
    note: "该段主要介绍了两班制、错峰上下班、轮流在公司办公等减少人员聚集、保持社交距离的措施，这些措施都需要公司制定相关行政规定。"
  },
  {
    id: "mt-15",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读",
    passageId: "mt-fast",
    highlightPara: "[VII]",
    num: 15,
    sentence: "请为 [VII] 段选择最匹配的小标题：",
    fixedOptions: FAST_MATCH_OPTIONS,
    optionTranslations: FAST_MATCH_TRANSLATIONS,
    answer: "Personal protective equipment",
    answerLetter: "B",
    pos: "匹配",
    meaning: "个人防护装备",
    translation: "对应第 [VII] 段主旨：佩戴口罩等个人防护装备。",
    note: "该段主要介绍了佩戴口罩等个人防护装备来控制病毒传播。"
  },
  {
    id: "mt-16",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读（是非题）",
    passageId: "mt-fast",
    highlightPara: "[III]",
    num: 16,
    sentence: "Both the company and the economy will suffer great losses if people are all kept at home to minimize risk.",
    fixedOptions: TF_OPTIONS,
    optionTranslations: TF_TRANSLATIONS,
    answer: "True",
    answerLetter: "A",
    pos: "是非",
    meaning: "正确（True）",
    translation: "如果人们都待在家中以减少风险，那么公司和经济都将遭受巨大损失。",
    note: "根据 [III] 段中的 “... you could keep everyone 100% safe by keeping them at home for the near future. But this will come at a great cost to your company and the economy.” 可知，人人都待在家中会给公司及经济带来巨大损失。"
  },
  {
    id: "mt-17",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读（是非题）",
    passageId: "mt-fast",
    highlightPara: "[IV]",
    num: 17,
    sentence: "Some core employees in critical jobs need to get back to the office.",
    fixedOptions: TF_OPTIONS,
    optionTranslations: TF_TRANSLATIONS,
    answer: "True",
    answerLetter: "A",
    pos: "是非",
    meaning: "正确（True）",
    translation: "一些关键岗位的核心员工需要回公司上班。",
    note: "根据 [IV] 段中的 “Evaluate critical, core workers who need to be onsite...” 可以推断本题干表述正确。"
  },
  {
    id: "mt-18",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读（是非题）",
    passageId: "mt-fast",
    highlightPara: "[V]",
    num: 18,
    sentence: "There is no need to use air cleaning devices in the building of the company.",
    fixedOptions: TF_OPTIONS,
    optionTranslations: TF_TRANSLATIONS,
    answer: "False",
    answerLetter: "B",
    pos: "是非",
    meaning: "错误（False）",
    translation: "不需要在公司大楼里使用空气清洁设备。",
    note: "根据 [V] 段中的 “At the room level, consider using portable air purifiers...” 可知，在室内需要使用空气净化器。"
  },
  {
    id: "mt-19",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读（是非题）",
    passageId: "mt-fast",
    highlightPara: "[VI]",
    num: 19,
    sentence: "The building can be de-densified with an extension of operating hours.",
    fixedOptions: TF_OPTIONS,
    optionTranslations: TF_TRANSLATIONS,
    answer: "True",
    answerLetter: "A",
    pos: "是非",
    meaning: "正确（True）",
    translation: "通过延长工作时间可以降低大楼的人员密度。",
    note: "根据 [VI] 段中的 “Consider extending operating hours and asking employees to come in shifts.” 可知，延长工作时间并让员工轮班可以降低人员密度。"
  },
  {
    id: "mt-20",
    source: "midterm",
    section: "mt-fast",
    sectionLabel: "期中 · 快速阅读（是非题）",
    passageId: "mt-fast",
    highlightPara: "[VII]",
    num: 20,
    sentence: "In addition to wearing masks, employees should be equipped with protective suits and glasses.",
    fixedOptions: TF_OPTIONS,
    optionTranslations: TF_TRANSLATIONS,
    answer: "Not mentioned",
    answerLetter: "C",
    pos: "是非",
    meaning: "未提及（Not mentioned）",
    translation: "除了戴口罩，员工还应配备防护服和护目镜。",
    note: "文章第七段提到员工应佩戴口罩，但未提及是否应穿防护服并佩戴护目镜。"
  },

  // ================= Part 3 · Passage 1: 科技与语言 (21-25) =================
  {
    id: "mt-21",
    source: "midterm",
    section: "mt-r1",
    sectionLabel: "期中 · 仔细阅读 1",
    passageId: "mt-r1",
    num: 21,
    sentence: "What do we learn about language in the Internet age according to the passage?",
    fixedOptions: [
      "The development of new languages has nothing to do with technology.",
      "Technology is not ruining language as many assume.",
      "Students may use text-speak in formal writing.",
      "Columnists tend to use text-speak to gain popularity."
    ],
    optionTranslations: [
      "新语言的发展与科技无关。",
      "科技并没有像许多人认为的那样毁掉语言。",
      "学生可能会在正式写作中使用网络短信体。",
      "专栏作家倾向于使用网络短信体来博取关注。"
    ],
    answer: "Technology is not ruining language as many assume.",
    answerLetter: "B",
    pos: "阅读",
    meaning: "主旨细节题",
    translation: "根据文章，关于互联网时代的语言我们了解到什么？",
    note: "文章第一段、第二段提到，很多人认为科技正在毁掉语言，而语言专家持反对态度，他们指出几乎没有证据表明语言确实在退化。"
  },
  {
    id: "mt-22",
    source: "midterm",
    section: "mt-r1",
    sectionLabel: "期中 · 仔细阅读 1",
    passageId: "mt-r1",
    num: 22,
    sentence: "What is the book Because Internet mainly about?",
    fixedOptions: [
      "What the Internet is doing to language.",
      "What we can know about language from the Internet.",
      "An introduction to popular Internet slang terms.",
      "The inevitability of studying language online."
    ],
    optionTranslations: [
      "互联网正在对语言造成什么影响。",
      "我们能从互联网中了解到关于语言的什么。",
      "流行网络俚语的介绍。",
      "在线研究语言的必然性。"
    ],
    answer: "What we can know about language from the Internet.",
    answerLetter: "B",
    pos: "阅读",
    meaning: "细节理解题",
    translation: "《Because Internet》这本书主要讲什么？",
    note: "文章第三段提到，这本书并没有将论述重点放在互联网对语言的影响上，而是重点论述了通过互联网可以了解到语言的哪些方面。"
  },
  {
    id: "mt-23",
    source: "midterm",
    section: "mt-r1",
    sectionLabel: "期中 · 仔细阅读 1",
    passageId: "mt-r1",
    num: 23,
    sentence: "What is the advantage of linguists studying language through the Internet?",
    fixedOptions: [
      "They can study more easily how language changes.",
      "They can save much time observing language learning.",
      "They can collect various linguistic resources in a short period.",
      "They can accurately predict the potential change of languages."
    ],
    optionTranslations: [
      "他们可以更轻松地研究语言如何变化。",
      "他们可以节省大量观察语言学习的时间。",
      "他们可以在短时间内收集各种语言资源。",
      "他们可以准确预测语言的潜在变化。"
    ],
    answer: "They can study more easily how language changes.",
    answerLetter: "A",
    pos: "阅读",
    meaning: "细节理解题",
    translation: "语言学家通过互联网研究语言的优势是什么？",
    note: "文章第三段提到，通过互联网研究语言有点像生物学家在培养皿中培养细菌：趋势出现、消失，平台兴起、衰落，这些让语言学家不用花太多时间即可观察到语言的发展动态。由此可知，优势是观察语言的动态变化更容易一些。"
  },
  {
    id: "mt-24",
    source: "midterm",
    section: "mt-r1",
    sectionLabel: "期中 · 仔细阅读 1",
    passageId: "mt-r1",
    num: 24,
    sentence: "What do we know about English and Icelandic?",
    fixedOptions: [
      "Technology can be used to preserve their early versions.",
      "They were the same in origin a thousand years ago.",
      "Language experts make great efforts to study their evolution.",
      "Icelandic can help us know about the early version of English."
    ],
    optionTranslations: [
      "科技可以用来保存它们的早期版本。",
      "一千年前它们在起源上是完全相同的。",
      "语言专家付出了巨大努力研究它们的演变。",
      "冰岛语可以帮助我们了解早期的英语。"
    ],
    answer: "Icelandic can help us know about the early version of English.",
    answerLetter: "D",
    pos: "阅读",
    meaning: "推理判断题",
    translation: "关于英语和冰岛语我们知道些什么？",
    note: "文章最后一段提到，一千年前，英语和冰岛语关系密切，甚至可能互通；之后，英语有了很大的发展，而冰岛语则变化较少。由此可知，语言专家可以通过冰岛语了解很早以前的英语。"
  },
  {
    id: "mt-25",
    source: "midterm",
    section: "mt-r1",
    sectionLabel: "期中 · 仔细阅读 1",
    passageId: "mt-r1",
    num: 25,
    sentence: "What characteristic does English have according to the last paragraph?",
    fixedOptions: ["Changeability.", "Complexity.", "Superiority.", "Standardization."],
    optionTranslations: ["易变性。", "复杂性。", "优越性。", "标准化。"],
    answer: "Changeability.",
    answerLetter: "A",
    pos: "阅读",
    meaning: "推理判断题",
    translation: "根据最后一段，英语具有什么特征？",
    note: "文章最后一段提到，从那时起，英语有了很大的发展；推特推动了更多的语言变化，英语更像推特。由此可以推断，易变（Changeability / mutability）是英语的特征之一。"
  },

  // ================= Part 3 · Passage 2: 古代建筑技术 (26-30) =================
  {
    id: "mt-26",
    source: "midterm",
    section: "mt-r2",
    sectionLabel: "期中 · 仔细阅读 2",
    passageId: "mt-r2",
    num: 26,
    sentence: "What does the word “renouncing” probably mean?",
    fixedOptions: ["Adopting.", "Developing.", "Giving up.", "Stating publicly."],
    optionTranslations: ["采纳，采用。", "发展，开发。", "放弃，摒弃。", "公开声明。"],
    answer: "Giving up.",
    answerLetter: "C",
    pos: "词义",
    meaning: "放弃，摒弃",
    translation: "单词“renouncing”最可能是什么意思？",
    note: "根据上文的 in the interest of sustainability（为了可持续发展）和后文中 in favor of older, more natural techniques（更倾向于使用更古老、更天然的技术）可知，此处应该是摒弃高耗能的现代建筑方法。"
  },
  {
    id: "mt-27",
    source: "midterm",
    section: "mt-r2",
    sectionLabel: "期中 · 仔细阅读 2",
    passageId: "mt-r2",
    num: 27,
    sentence: "Which of the following is NOT true about CSRE?",
    fixedOptions: [
      "It has been used to build new accommodations in China.",
      "It is helpful to reduce the cost of construction.",
      "It is much stronger than traditional rammed earth.",
      "It is more sustainable than traditional rammed earth."
    ],
    optionTranslations: [
      "它已在中国被用于建造新住房。",
      "它有助于降低建筑成本。",
      "它比传统夯土坚固得多。",
      "它比传统夯土更具可持续性。"
    ],
    answer: "It is more sustainable than traditional rammed earth.",
    answerLetter: "D",
    pos: "细节",
    meaning: "排除判断题",
    translation: "以下关于 CSRE 的说法哪项是不正确的？",
    note: "题目要求找出关于 CSRE 不正确的说法。第二段提到西安建筑科技大学探索用 CSRE 帮助农村建新房（A对）、比普通建材更经济（B对）、比传统夯土更坚固（C对），并未说比传统夯土“更可持续”（D无中生有/错误）。"
  },
  {
    id: "mt-28",
    source: "midterm",
    section: "mt-r2",
    sectionLabel: "期中 · 仔细阅读 2",
    passageId: "mt-r2",
    num: 28,
    sentence: "What can we learn about dougong from the third paragraph?",
    fixedOptions: [
      "It was once used only in China in ancient times.",
      "It was mainly used to build pagoda eaves.",
      "It has been reinvented and used in modern constructions.",
      "It has been reinvented today mainly for its sustainable value."
    ],
    optionTranslations: [
      "古代它只在中国使用过。",
      "它主要用于建造宝塔飞檐。",
      "它已被重新创新并应用于现代建筑。",
      "如今重新创新它主要是为了其可持续价值。"
    ],
    answer: "It has been reinvented and used in modern constructions.",
    answerLetter: "C",
    pos: "细节",
    meaning: "段落理解题",
    translation: "从第三段中关于斗拱（dougong）我们可以了解到什么？",
    note: "第三段提到，当代建筑师建造 Café Kureon 和中国美术馆（China Art Museum）时重新应用并创新了斗拱结构。本段首句强调它不仅因可持续性受重视，也出于结构和美学需要，两者并无主次之分。"
  },
  {
    id: "mt-29",
    source: "midterm",
    section: "mt-r2",
    sectionLabel: "期中 · 仔细阅读 2",
    passageId: "mt-r2",
    num: 29,
    sentence: "What is said about the future of ancient construction methods?",
    fixedOptions: [
      "They are likely to be used in massive structures.",
      "They are likely to be more popular than modern construction methods.",
      "They will help more innovators turn to the tradition.",
      "They will help reduce the impact of climate change on buildings."
    ],
    optionTranslations: [
      "它们有可能被用于大型建筑结构。",
      "它们可能会比现代建筑方法更受欢迎。",
      "它们将帮助更多创新者转向传统。",
      "它们将有助于减少气候变化对建筑的影响。"
    ],
    answer: "They are likely to be used in massive structures.",
    answerLetter: "A",
    pos: "细节",
    meaning: "定位理解题",
    translation: "关于古代建筑方法的未来，文中说了什么？",
    note: "根据题干中的关键信息 the future 定位到第四段倒数第二句：尽管许多这样的技术依赖于就地取材小规模使用，但古代的建筑方法也可能适用于大型结构（large-scale / massive structures）。"
  },
  {
    id: "mt-30",
    source: "midterm",
    section: "mt-r2",
    sectionLabel: "期中 · 仔细阅读 2",
    passageId: "mt-r2",
    num: 30,
    sentence: "Which of the following may be the best title for the passage?",
    fixedOptions: [
      "The future of the old: How ancient construction techniques are being updated.",
      "The charm of the old: How ancient construction techniques developed gradually.",
      "The invention of tradition: Examples of the creation of old construction techniques.",
      "The continuity of tradition: Examples of the mixture of tradition and innovation."
    ],
    optionTranslations: [
      "古老技术的未来：古代建筑技术如何不断更新。",
      "古老技术的魅力：古代建筑技术如何逐步发展。",
      "传统的发明：古代建筑技术的创造示例。",
      "传统的延续：传统与创新融合的示例。"
    ],
    answer: "The future of the old: How ancient construction techniques are being updated.",
    answerLetter: "A",
    pos: "主旨",
    meaning: "最佳标题题",
    translation: "以下哪项可能是本文的最佳标题？",
    note: "文章第一段就提出了主题 reinterpretations of ancient construction（传统建筑技术的再应用），随后以 CSRE 和斗拱为例说明传统建筑技术如何被改进更新用于现代，最后展望其未来的应用与创新。"
  },

  // ================= Part 3 · Passage 3: 自动驾驶与老年人 (31-35) =================
  {
    id: "mt-31",
    source: "midterm",
    section: "mt-r3",
    sectionLabel: "期中 · 仔细阅读 3",
    passageId: "mt-r3",
    num: 31,
    sentence: "What does the author say about the influence of self-driving cars?",
    fixedOptions: [
      "They provide help for the isolated young people.",
      "They are expected to reduce people’s anxiety of driving cars.",
      "They make it possible for the disabled to be more independent.",
      "They enable older adults to stay in their own homes."
    ],
    optionTranslations: [
      "它们为孤立的年轻人提供帮助。",
      "它们有望减轻人们的开车焦虑。",
      "它们使残障人士有可能更加独立。",
      "它们让老年人能够待在自己家里。"
    ],
    answer: "They make it possible for the disabled to be more independent.",
    answerLetter: "C",
    pos: "细节",
    meaning: "细节理解题",
    translation: "作者认为自动驾驶汽车的影响是什么？",
    note: "文章第一段提到，引入无人驾驶汽车对老年人的生活影响重大。此外，无人驾驶技术有可能让残疾人士更加独立（greater level of independence）。"
  },
  {
    id: "mt-32",
    source: "midterm",
    section: "mt-r3",
    sectionLabel: "期中 · 仔细阅读 3",
    passageId: "mt-r3",
    num: 32,
    sentence: "Which of the following is NOT mentioned as a car feature already common today?",
    fixedOptions: [
      "Detecting slow-moving cars.",
      "Updating road conditions.",
      "Automatic emergency braking.",
      "Adaptive cruise control."
    ],
    optionTranslations: [
      "检测低速行驶的车辆。",
      "更新路况信息。",
      "自动紧急制动。",
      "自适应巡航控制。"
    ],
    answer: "Detecting slow-moving cars.",
    answerLetter: "A",
    pos: "细节",
    meaning: "排除判断题",
    translation: "以下哪项作为如今已普遍存在的汽车功能未被提及？",
    note: "文章第二段提到：现在车辆可以联网提供道路、交通和天气信息（B对），利用先进的紧急刹车系统避免碰撞（C对），并利用自适应巡航控制提高燃油效率、降低疲劳（D对）；未提及“检测慢速行驶车辆”。"
  },
  {
    id: "mt-33",
    source: "midterm",
    section: "mt-r3",
    sectionLabel: "期中 · 仔细阅读 3",
    passageId: "mt-r3",
    num: 33,
    sentence: "Why does FLOURISH focus on the needs of older adults?",
    fixedOptions: [
      "Because the customer base of this group is larger.",
      "Because old people have more time to travel around.",
      "Because it is undertaking a research on older adults.",
      "Because it intends to improve their quality of life."
    ],
    optionTranslations: [
      "因为这一群体的客户基数更大。",
      "因为老年人有更多时间四处旅行。",
      "因为它正在开展一项针对老年人的研究。",
      "因为它旨在改善老年人的生活质量。"
    ],
    answer: "Because it intends to improve their quality of life.",
    answerLetter: "D",
    pos: "推理",
    meaning: "因果推理题",
    translation: "为什么 FLOURISH 项目专注于老年人的需求？",
    note: "文章第四段最后两句提到，如果某人难以到处走动，其生活质量就会下降。因此，FLOURISH 必须帮助老年人走出家门、到处走走，以改善他们的生活质量。"
  },
  {
    id: "mt-34",
    source: "midterm",
    section: "mt-r3",
    sectionLabel: "期中 · 仔细阅读 3",
    passageId: "mt-r3",
    num: 34,
    sentence: "What has FLOURISH particularly done to develop the technology of driverless cars?",
    fixedOptions: [
      "It has worked with experts from other industries.",
      "It has integrated the latest AI technology.",
      "It has built an automated test platform.",
      "It has listened to older people about their needs."
    ],
    optionTranslations: [
      "它与其他行业的专家进行了合作。",
      "它整合了最新的人工智能技术。",
      "它建立了一个自动化测试平台。",
      "它倾听了老年人关于自身需求的声音。"
    ],
    answer: "It has listened to older people about their needs.",
    answerLetter: "D",
    pos: "细节",
    meaning: "细节理解题",
    translation: "FLOURISH 在开发无人驾驶汽车技术方面特别做了什么？",
    note: "由文章倒数第二段中的 “... FLOURISH is important because it has particularly worked with older people to help develop the technology. ‘We’ve heard from older people ...’” 可知，该项目特别注重聆听老人的心声和需求。"
  },
  {
    id: "mt-35",
    source: "midterm",
    section: "mt-r3",
    sectionLabel: "期中 · 仔细阅读 3",
    passageId: "mt-r3",
    num: 35,
    sentence: "What does the underlined phrase “social inclusion” mean in the last paragraph?",
    fixedOptions: [
      "The practice of inviting all groups of people to join social organizations.",
      "The action of allowing everyone to use public spaces freely.",
      "The policy of distributing economic benefits evenly in society.",
      "The act of providing equal access to resources and opportunities for all."
    ],
    optionTranslations: [
      "邀请所有群体加入社会组织的做法。",
      "允许每个人自由使用公共空间的行为。",
      "在社会中平均分配经济利益的政策。",
      "为所有人提供平等获取资源和机会的行为。"
    ],
    answer: "The act of providing equal access to resources and opportunities for all.",
    answerLetter: "D",
    pos: "词义",
    meaning: "社会包容/平等参与",
    translation: "最后一段中画线短语“social inclusion”是什么意思？",
    note: "根据最后一段上下文：该项目专注于自动驾驶汽车对老年人及行动不便人群的影响，帮助他们实时做出出行决策，让车辆更具包容性。由此可知“social inclusion”意指为每位社会成员提供均等的资源和机会。"
  }
];
