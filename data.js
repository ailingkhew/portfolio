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
      "description": "Tako runs on the company’s own servers. Pick one source, ask a question and check the passages cited in the draft. A person must approve any external action.",
      "tools": [
        "gbrain",
        "Ollama",
        "Keyword and vector search",
        "Human review"
      ],
      "href": "https://github.com/Airinggg/tako",
      "link": "Tako on GitHub",
      "example": {
        "heading": "Example · A team handover",
        "question": "“Which version did the team approve?”",
        "steps": [
          [
            "Source",
            "Select the project notes. The latest decision names version B and records who approved it."
          ],
          [
            "Draft",
            "Tako cites the note in its draft answer, “Version B.” Open the note to check the author and date."
          ],
          [
            "Review",
            "A reviewer checks the draft and decides whether to share it. Nothing is sent automatically."
          ]
        ]
      }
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
      "category": "Applied AI · Family safety concept",
      "description": "A family could check a suspicious message, image or voice note before acting on it. Aletheia would explain what the sender wants, who might benefit and what could go wrong.",
      "tools": [],
      "role": "I proposed a way for families to spot pressure tactics in potential AI scams.",
      "example": {
        "heading": "Example · A voice message",
        "question": "“It’s me. I need money now. Please don’t call.”",
        "steps": [
          [
            "Intent",
            "The speaker wants an urgent transfer and discourages a call that could confirm their identity."
          ],
          [
            "Benefit",
            "Who gets the money? A familiar voice alone cannot tell you who controls the receiving account."
          ],
          [
            "Risk",
            "The money could go to an impersonator. Check with the family member using a number you already know."
          ]
        ]
      }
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
      "description": "Takoは、社内の情報を自社環境で管理する知識台帳です。情報源を一つ選んで質問すると、根拠となる箇所を引用した回答案が返ります。社外に送るには担当者の承認が必要です。",
      "tools": [
        "gbrain",
        "Ollama",
        "キーワード検索・ベクトル検索",
        "人による承認"
      ],
      "href": "https://github.com/Airinggg/tako",
      "link": "GitHubでTakoを見る",
      "example": {
        "heading": "使用例 · 業務の引き継ぎ",
        "question": "「チームが承認したのはどの版？」",
        "steps": [
          [
            "情報源",
            "プロジェクトの議事録を選びます。最新の記録には、B案と承認者の名前が残っています。"
          ],
          [
            "回答案",
            "Takoが「B案です」と引用付きで回答案を作成。議事録を開いて作成者と日付を確認します。"
          ],
          [
            "承認",
            "担当者が内容を確認し、共有するかどうかを判断します。自動送信はされません。"
          ]
        ]
      }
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
      "category": "AI応用 · 家族向けアプリの構想",
      "description": "届いたメッセージや画像、音声に不審な点があれば、行動する前に家族で確認できます。どんな行動を促しているか、誰が利益を得るか、どんな被害が起こり得るかを伝える構想です。",
      "tools": [],
      "role": "生成AIを使った詐欺で、相手が判断を急がせる手口に家族で気づけるアプリを構想しました。",
      "example": {
        "heading": "想定例 · 音声メッセージ",
        "question": "「私だよ。すぐ送金して。電話はしないで」",
        "steps": [
          [
            "意図",
            "送金を急がせ、本人かどうかを確かめる電話をさせないようにしています。"
          ],
          [
            "受益者",
            "お金を受け取るのは誰でしょう。聞き慣れた声だけでは、振込先の口座の持ち主は分かりません。"
          ],
          [
            "リスク",
            "なりすましの相手に送金する恐れがあります。以前から知っている連絡先で家族に確認します。"
          ]
        ]
      }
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
