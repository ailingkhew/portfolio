const work = [
  [
    {
      "id": "rakuwalk",
      "name": "RakuWalk",
      "category": "Civic tech · Tokyo Governor’s Cup Open Data Hackathon 2026",
      "description": "A bilingual walking route planner for hot days. Compare the fastest, shade-priority, and indoor-and-shade-priority routes by travel time and heat exposure. The map also shows the heat index (WBGT), cooling shelters, and water refill points. Built as a five-person team submission.",
      "tools": [
        "React",
        "TypeScript",
        "MapLibre GL JS",
        "FastAPI"
      ],
      "href": "https://odhackathon.metro.tokyo.lg.jp/collection/6632606470123586922/?year=2026",
      "link": "Official RakuWalk submission"
    },
    {
      "id": "tako",
      "name": "Tako",
      "category": "Applied AI · STAPS 2026",
      "description": "An on-premise company knowledge register. Ask a question across connected tools and get a locally drafted answer with citations. A person approves anything intended for external use.",
      "tools": [
        "Ollama",
        "Retrieval",
        "Human review"
      ],
      "href": "https://github.com/Airinggg/tako",
      "link": "Tako on GitHub"
    },
    {
      "id": "kurasu",
      "name": "Kurasu AI",
      "category": "Applied AI · Impact Kyoto 2026",
      "description": "A mobile assistant for practical tasks in Japan, from understanding a missed-delivery notice to finding a clinic or decoding a form. Co-built with Abdul Ali.",
      "tools": [
        "React",
        "FastAPI",
        "Gemini",
        "Vertex AI"
      ],
      "href": "https://github.com/Airinggg/kurasu-ai-impact-kyoto",
      "link": "Kurasu AI on GitHub"
    },
    {
      "id": "ev-battery-digital-twin",
      "name": "EV Digital Twin: Battery State Estimation",
      "category": "Battery modeling · Simulation",
      "description": "How can an EV estimate its battery charge when the initial reading is wrong? I compared current integration (coulomb counting) with an extended Kalman filter that uses voltage feedback. On simulated driving cycles, voltage feedback helped correct errors from a wrong starting charge or a biased current sensor. Validation against measured battery data is pending.",
      "tools": [
        "Python",
        "Coulomb counting",
        "Extended Kalman filter"
      ]
    },
    {
      "id": "airbrush",
      "name": "AirBrush",
      "category": "Assistive technology",
      "description": "A motion-controlled calligraphy prototype. A wrist sensor translates movement onto a digital canvas, and a foot pedal controls where the brush stroke starts and stops.",
      "tools": [
        "MPU6050",
        "ESP microcontroller"
      ]
    },
    {
      "id": "aletheia",
      "name": "Aletheia",
      "category": "Applied AI · Digital trust",
      "description": "An exploration of how to identify deceptive intent in AI-generated content and help protect people targeted by scams.",
      "tools": []
    },
    {
      "id": "micro-ct",
      "name": "Micro-CT image translation",
      "category": "Imaging research",
      "description": "A paired image translation study that examines when generated scans introduce structures the evidence cannot support.",
      "tools": [
        "Pix2Pix",
        "Conditional GAN"
      ]
    },
    {
      "id": "food-image",
      "name": "Food-image calorie estimation",
      "category": "Computer vision research",
      "description": "A pipeline trained on UECFood100 that detects food in photos and estimates calories using a regression model.",
      "tools": [
        "YOLO",
        "VGG16"
      ]
    },
    {
      "id": "thin-films",
      "name": "Ga–O thin films",
      "category": "Materials research",
      "description": "A study of solution-based electrodeposition for gallium oxide thin films.",
      "tools": [
        "Electrodeposition"
      ]
    }
  ],
  [
    {
      "id": "rakuwalk",
      "name": "RakuWalk",
      "category": "シビックテック · 東京オープンデータハッカソン2026",
      "description": "暑い日の徒歩ルートを提案する、2言語対応のアプリです。最短時間、日陰優先、屋内・日陰優先の3つのルートを、所要時間と暑さへのさらされやすさで比較できます。地図には暑さ指数（WBGT）、クーリングシェルター、給水スポットも表示します。5人のチームで開発・応募しました。",
      "tools": [
        "React",
        "TypeScript",
        "MapLibre GL JS",
        "FastAPI"
      ],
      "href": "https://odhackathon.metro.tokyo.lg.jp/collection/6632606470123586922/?year=2026",
      "link": "RakuWalkの公式応募ページ"
    },
    {
      "id": "tako",
      "name": "Tako",
      "category": "AI応用 · STAPS 2026",
      "description": "オンプレミスで動く社内ナレッジ管理ツールです。質問すると、連携したツールから情報を検索し、出典付きの回答案をローカルで生成します。社外向けに使う内容は、人が確認・承認します。",
      "tools": [
        "Ollama",
        "情報検索",
        "人によるレビュー"
      ],
      "href": "https://github.com/Airinggg/tako",
      "link": "GitHubでTakoを見る"
    },
    {
      "id": "kurasu",
      "name": "Kurasu AI",
      "category": "AI応用 · Impact Kyoto 2026",
      "description": "不在票の読み方、近くのクリニック探し、書類の内容確認など、日本での暮らしを支えるモバイルアシスタントです。Abdul Aliさんと共同で開発しました。",
      "tools": [
        "React",
        "FastAPI",
        "Gemini",
        "Vertex AI"
      ],
      "href": "https://github.com/Airinggg/kurasu-ai-impact-kyoto",
      "link": "GitHubでKurasu AIを見る"
    },
    {
      "id": "ev-battery-digital-twin",
      "name": "EVデジタルツイン：バッテリー充電率推定",
      "category": "バッテリーモデリング · シミュレーション",
      "description": "初期充電率がずれているとき、EVはバッテリーの残量をどう推定できるでしょうか。電流積算と、電圧で補正する拡張カルマンフィルタを比較しました。模擬走行では、初期充電率のずれや電流センサーの偏りによる推定誤差を電圧補正で抑えられました。実測データでの検証は今後の課題です。",
      "tools": [
        "Python",
        "電流積算",
        "拡張カルマンフィルタ"
      ]
    },
    {
      "id": "airbrush",
      "name": "AirBrush",
      "category": "支援技術",
      "description": "体の動きで操作するデジタル書道の試作機です。手首のセンサーで動きをデジタルキャンバスに反映し、フットペダルで筆の入りと終わりを操作します。",
      "tools": [
        "MPU6050",
        "ESPマイコン"
      ]
    },
    {
      "id": "aletheia",
      "name": "Aletheia",
      "category": "AI応用 · デジタルトラスト",
      "description": "AI生成コンテンツに含まれる人を欺く意図を見極め、詐欺の標的になった人を守るための方法を探る取り組みです。",
      "tools": []
    },
    {
      "id": "micro-ct",
      "name": "マイクロCT画像変換",
      "category": "画像研究",
      "description": "対応する画像のペアを用いた画像変換の研究です。元のデータでは裏づけられない構造が、生成画像にどのような条件で現れるかを検討します。",
      "tools": [
        "Pix2Pix",
        "Conditional GAN"
      ]
    },
    {
      "id": "food-image",
      "name": "料理画像からのカロリー推定",
      "category": "コンピュータビジョン研究",
      "description": "UECFood100で学習したパイプラインで、写真内の料理を検出し、回帰モデルでカロリーを推定します。",
      "tools": [
        "YOLO",
        "VGG16"
      ]
    },
    {
      "id": "thin-films",
      "name": "酸化ガリウム薄膜",
      "category": "材料研究",
      "description": "溶液からの電析による酸化ガリウム薄膜の作製に関する研究です。",
      "tools": [
        "電析"
      ]
    }
  ]
]