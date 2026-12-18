// Entry fields: date or status, title, first-person summary, optional project ID or evidence link.
function chapters(){
 const bi=t
 return [
 [bi("Research achievements","研究業績"),[
 [bi("Published abstract · First author","発表要旨掲載 · 筆頭著者"),
  '<span lang="en">Near-neutral aqueous electrodeposition of Al–O thin films</span>',
  '<span lang="en"><strong>Khew Ai Ling</strong>, Khoo Pei Loon, Katsutoshi Sakai, Masakazu Kobayashi, Izaki Masanobu</span><br>'+
  bi("<cite>ICMEA 2026 Programme and Proceeding Book</cite>, p. 368.","ICMEA 2026 予稿集、368頁。"),
  "https://www.icmeaconference.com/ICMEA_2026_Proceeding_Book.pdf?v=20261217#page=396",bi("Read abstract (PDF page 396)","要旨を読む（PDFの396ページ）")],
 [bi("Oral presentation · 2026.10.22","口頭発表 · 2026.10.22"),"ICMEA 2026",bi("I gave an oral presentation in Kocaeli, Türkiye, on near-neutral aqueous electrodeposition of Al–O thin films.","トルコ・コジャエリで「Near-neutral aqueous electrodeposition of Al–O thin films」を口頭発表しました。")],
 [bi("Oral presentation · 2026","口頭発表 · 2026"),"ICMSM 2026",bi("I gave an oral presentation at the 7th International Conference on Materials Science and Manufacturing.","第7回材料科学・製造国際会議（ICMSM 2026）で口頭発表を行いました。")],
 [bi("Undergraduate research","学部研究"),bi("Al–O thin films","Al–O薄膜"),bi("I formed Al–O films on FTO-coated substrates from a near-neutral solution. The composition, formation mechanism and electrical properties still need investigation.","中性付近の水溶液からFTO被覆基板上にAl–O薄膜を形成しました。組成や形成機構、電気特性は引き続き評価が必要です。")],
 [bi("Manuscript submitted","論文投稿中"),"Materials Today Chemistry",bi("I ran experiments and wrote part of a related oxide-film manuscript as second author. Publication is pending.","関連する酸化物薄膜の研究で実験と論文の一部執筆を担当し、第二著者として投稿しました。採否は未定です。")],
 ["2026.04",bi("Ga–O deposition","Ga–O薄膜の電析"),bi("I began studying solution-based electrochemical film formation and materials characterization at Toyohashi University of Technology.","豊橋技術科学大学で、新しい溶液プロセスによるGa–O薄膜の電気化学形成設計と材料評価に取り組み始めました。"),8],
 ["2025.10",bi("SPring-8 micro-CT data","SPring-8のマイクロCTデータ"),bi("Using scans collected by my lab, I compared Pix2Pix, U-Net and PatchGAN to examine when generated images introduce unsupported structures.","研究室が測定した画像を使い、Pix2Pix、U-Net、PatchGANを比較し、生成画像の幻覚と科学的忠実性を評価しました。"),6],
 [bi("Proposed · 2027–29","研究計画 · 2027〜29"),bi("A semi-automated thin-film lab","半自動製膜ラボの構想"),bi("For my master’s research, I plan to study how the films form and test a system that suggests the next experiment for a researcher to review.","修士課程では、膜の形成機構を調べ、AIが次の実験条件を提案し研究者が確認する半自動システムを検証する計画です。")]
 ]],
 [bi("Hackathons","ハッカソン・開発"),[
 [bi("Team entry · Sep 27, 2026","チーム参加 · 2026年9月27日"),bi("AI Film Hackathon in Tokyo","AIフィルムハッカソン in 東京"),bi("My team and I used Magnific to generate scenes for a short film. We worked to keep the characters and mood consistent across shots.","チームで短編映画の制作に取り組みました。Magnificでシーンを生成し、場面が変わっても登場人物や映像の雰囲気が自然につながるよう工夫しました。"),bi("https://luma.com/bh53opnl","https://luma.com/bh53opnl?locale=ja"),bi("Event details","イベント概要")],
 [bi("First prize · 2026","最優秀賞 · 2026"),"Kurasu AI · Impact Kyoto",bi("Abdul Ali and I built a mobile assistant to help residents and visitors navigate everyday tasks in Japan.","Abdul Aliさんと、日本での日常生活を支援するモバイルアシスタントを共同開発しました。"),2],
 [bi("Team entry · 2026","チーム応募 · 2026"),bi("RakuWalk · Tokyo Open Data Hackathon","RakuWalk · 東京オープンデータハッカソン"),bi("Our five-person team compared time, shade and indoor options for walking on hot days.","暑い日の徒歩ルートを、所要時間や日陰、屋内の利用で比較できるサービスを5人で試作しました。"),0],
 [bi("Team prototype","チーム試作"),"gbrainOpt · Transpose Hackathon",bi("At Ritsumeikan University, my team prototyped a way to turn expert know-how into steps AI can follow and assess them against real work outcomes.","立命館大学で、熟練者のノウハウをAIが実行できる手順に整理し、業務成果で評価する仕組みをチームで試作しました。"),"https://www.compiled.sh/articles/gstack-x-gbrain-hackathon-2",bi("Event article","イベント記事")],
 [bi("Concept · 2026","構想 · 2026"),"Mamoroom · OpenAI Codex Student Builder Fest",bi("I took part in the hackathon and developed the concept for a conversational guide for parents.","ハッカソンに参加し、会話を通じて子育てを支援するナビゲーターを構想しました。")],
 [bi("Special award · 2025","特別賞 · 2025"),bi("AirBrush · iCAN Japan preliminary round","AirBrush · iCAN日本予選"),bi("I helped develop an assistive calligraphy prototype with Team Zenith. We received the Challenge Division Special Award.","Team Zenithで上肢に障害のある方のための書道支援機器の開発に参加し、チャレンジ部門特別賞を受賞しました。"),4]
 ]],
 [bi("Programs","プログラム"),[
 [bi("Selected · 2026.10","選抜 · 2026.10"),"LLMATCH Season 5",bi("I joined the University of Tokyo’s Matsuo-Iwasawa Laboratory program to study large language models and explore their use in lab automation.","東京大学松尾・岩澤研究室のプログラムに選抜され、大規模言語モデルの基礎と応用を学び、研究自動化への活用を検討しています。")],
 ["2026.08–10","Tako · STAPS Summer 2026",bi("During STATION Ai’s student entrepreneurship program, I interviewed small businesses in Toyohashi. Our team reached the final pitch and received the STAPS Special Prize.","STATION Aiの学生起業家育成プログラムで豊橋の中小企業にヒアリングを行い、チームで最終ピッチに進み、STAPS Special Prizeを受賞しました。"),1],
 [bi("Startup exchange","起業家交流"),"Tokyo Innovation Base",bi("I listened to pitches by Singaporean startups and spoke directly with the founders about reaching customers.","シンガポールのスタートアップによるピッチを聴き、創業者と顧客への技術の届け方について意見交換しました。")],
 ["2020",bi("Mountain City Map · Ipoh","山城人文地图 · イポー"),bi("I helped create and edit a collection of fifteen essays about the city of Ipoh.","イポーの街を題材にした15編のエッセイ集の制作・編集に参加しました。")]
 ]],
 [bi("Community","地域・交流"),[
 [bi("Dec 21, 2026 – Feb 28, 2027","2026年12月21日〜2027年2月28日"),bi("Sajuping Ambassador · First cohort","サジュピン アンバサダー第1期"),bi("I was appointed to the first group of ambassadors for Sajuping, an AI app for Four Pillars astrology.","AI四柱推命アプリ「サジュピン」の第1期アンバサダーに任命されました。"),bi("https://sajuping.ai/en/home","https://sajuping.ai/ja/home"),bi("About the app","アプリの紹介")],
 [bi("Member since May 2026","2026年5月から在籍"),bi("Google AI Student Community","Google AI 学生コミュニティ"),bi("I share practical ways to use Gemini with students on campus.","学内で学生にGeminiの使い方や活用例を紹介しています。")],
 [bi("Youth member · 2025.04","若者議員 · 2025.04"),bi("Toyohashi Wakaba Council","豊橋わかば議会"),bi("With the Enishi Support Committee, I co-proposed a way to connect young volunteers with local organizations and presented it to the mayor and city councillors. The city adopted the proposal.","縁サポート委員会で「だもんで若者がやるっていっとるじゃん！」を共同提案し、豊橋市長と市議会議員に発表しました。提案は採択されました。"),"https://www.city.toyohashi.lg.jp/secure/10519/R8midokorokikoukaikaku.pdf#page=42",bi("City document · p. 42","市の資料 · 42ページ")],
 [bi("Volunteer · 2026","ボランティア · 2026"),bi("Aichi-Nagoya Asian Games","愛知・名古屋アジア競技大会"),bi("I worked with other volunteers and event staff to support Games operations.","ほかのスタッフと協力し、大会の運営を支えました。")],
 [bi("Volunteer","ボランティア"),bi("Tokaido cleanup","東海道五十三次の清掃活動"),bi("I joined a community cleanup along the historic Tokaido route.","東海道五十三次に関する清掃活動に参加し、地域の環境美化に取り組みました。")],
 [bi("Community exchange","地域交流"),bi("Himawari","ひまわり"),bi("I helped connect international students with local residents through a neighborhood exchange group.","地域交流グループで、大学の留学生と地域の方々の交流に関わりました。")],
 [bi("Participant","参加者"),"Global Lounge",bi("I joined several Japanese and English conversation sessions organized by the Toyohashi International Association.","豊橋市国際交流協会が主催する日本語・英語での交流会に複数回参加しました。")]
 ]],
 [bi("Teaching & campus","教育・学内活動"),[
 ["2026.09",bi("Student research assistant","学生リサーチアシスタント"),bi("I create educational materials that explain research to learners at Toyohashi University of Technology.","豊橋技術科学大学で研究内容を学習者向けに整理し、教育コンテンツを作成しています。")],
 ["2026.05",bi("Intercultural learning facilitator","異文化共修ファシリテーター"),bi("I helped students from different language and cultural backgrounds learn together.","言語や文化の異なる学生が共に学び、交流する場づくりに関わりました。")],
 ["2025.04",bi("International student support assistant","留学生支援アシスタント"),bi("I supported international students at Toyohashi University of Technology.","豊橋技術科学大学で留学生支援に携わりました。")],
 ["2025.04",bi("Deputy class representative","機械工学課程3年次副代表"),bi("I represented third-year mechanical engineering students in campus activities.","機械工学課程の3年次副代表として学内活動に参加しました。")],
 [bi("English tutor","英語学習支援"),bi("Eiken preparation","英検対策"),bi("I tutored middle and high school students who went on to pass Eiken Grade 2 and Pre-1 exams.","中高生の英語学習を支援し、担当した生徒たちが英検2級・準1級に合格しました。")]
 ]],
 [bi("Achievements","受賞・修了・資格"),[
 ["STAPS Summer 2026",bi("STAPS Special Prize","STAPS Special Prize（特別賞）"),bi("Our team won the STAPS Special Prize for Tako at STATION Ai’s final pitch. I interviewed small businesses in Toyohashi and helped develop our product and business plan.","STATION Aiの最終ピッチで、チームで開発したTakoが特別賞を受賞しました。私は豊橋の中小企業にヒアリングを行い、製品と事業計画の策定に携わりました。"),1],
 [bi("iCAN 2025 · Japan preliminary round","iCAN 2025 · 日本予選"),bi("Challenge Division Special Award","チャレンジ部門特別賞"),bi("Team Zenith received this award for AirBrush. I helped build the calligraphy aid, which uses a wrist sensor and a foot pedal.","Team Zenithの一員として、手首のセンサーと足元のペダルで操作する書道支援機器「AirBrush」の開発に携わり、チームで特別賞を受賞しました。"),4],
 [bi("Semifinalist · May 2026","準決勝進出 · 2026年5月"),bi("Tongali Business Plan Contest 2026","Tongaliビジネスプランコンテスト2026"),bi("I reached the semifinals with Aletheia, an app concept that helps families spot signs of a scam in messages, images and voice notes.","メッセージや画像、音声に潜む詐欺の兆候を家族で確認できるアプリ「Aletheia」を提案し、準決勝に進出しました。"),5],
 [bi("Course completed","集中講義修了"),bi("Large Language Models 1","大規模言語モデル1"),bi("I completed this intensive course offered by the Matsuo-Iwasawa Laboratory at the University of Tokyo.","東京大学の松尾・岩澤研究室が主宰する集中講義「大規模言語モデル1」を修了しました。"),"https://weblab.t.u-tokyo.ac.jp/lecture/course-list/large-language-model/",bi("Course overview","講座概要")],
 [bi("Top 10 finalist","トップ10ファイナリスト"),bi("Kanji AI (幹事AI) · Gemini in Chrome","幹事AI · Gemini in Chrome"),bi("I presented Kanji AI at Google Japan’s Shibuya office. It helps organizers choose a venue for guests with long commutes or early last trains.","Google Japanの渋谷オフィスで「幹事AI」を発表しました。移動時間が最も長い人や終電が早い人に配慮し、幹事の会場選びを支援します。"),"https://lnkd.in/p/gY5ApZKH",bi("My LinkedIn post","LinkedInの投稿")],
 ["2025","TOEIC",bi("Score of 955.","955点を取得。")],
 ["2024","JLPT N1",bi("Passed the Japanese-Language Proficiency Test at N1 level.","日本語能力試験N1に合格。")],
 ["2020","INTEC Academic Excellence Award",bi("Awarded during my preparatory studies for university in Japan.","日本留学準備課程で受賞しました。")],
 ["2019",bi("Malaysian SPM awards","マレーシア中等教育修了資格試験（SPM）"),bi("My school recognized my science and overall results in the SPM examinations.","理科および総合成績で最優秀賞を受賞しました。"),"https://pubhtml5.com/mwvt/tsut/2020/38",bi("School yearbook · p. 38","校刊 · 38ページ")],
 ]],
 [bi("Press","メディア掲載"),[
 ["2026.10.15",bi("Higashi Aichi Shimbun · Student Profiles, Vol. 24","東愛知新聞「籔内龍介の学生紹介ファイル」第24回"),
  bi("I talked about my first idea contest at Suzuka College and the challenge of interviewing manufacturers while building Tako, our team’s AI tool for factories.","高専で初めて参加したアイデアコンテストや、製造業向けのAIツール「Tako」をチームで開発する中で、企業へのヒアリングに苦労した経験をお話ししました。"),
  "https://higashiaichi.jp/news/detail.php?id=28069",bi("Read the interview (Japanese)","インタビューを読む"),
  {title:bi("Hi-Okoshi","火-Okoshi"),date:"2026.10.20",
   text:bi("Hi-Okoshi shared my interview in its student series. The program connects students with entrepreneurs, local businesses and governments to develop projects that address community needs.","火-Okoshiのサイトでもインタビューが紹介されました。火-Okoshiは、学生が起業家の助言を受け、地域の企業や自治体とともに地域課題に取り組む実践型プログラムです。"),
   url:"https://www.hiokoshi.jp/news/p50fvym17w1r",label:bi("Hi-Okoshi announcement","火-Okoshiの掲載記事を読む")}]
 ]]
 ]
}
