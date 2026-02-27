/**
 * LocalAI Integration Module
 * Primary AI agent for MetaAds Platform
 * Supports 10 languages with specialized creative prompts
 */

// Creative prompts for each language and campaign goal
const CREATIVE_PROMPTS = {
  en: {
    awareness: `Generate a compelling ad copy for brand awareness that creates curiosity and novelty. Focus on:
- Hook that stops the scroll
- Highlight unique company personality
- Use trending language/memes
- Create FOMO subtly
Maximum 280 characters for social ad.`,
    
    traffic: `Generate click-worthy ad copy designed to drive website traffic. Focus on:
- Compelling headline that creates intrigue
- Clear value proposition
- Strong call-to-action
- Urgency or curiosity trigger
Maximum 280 characters.`,
    
    leads: `Generate ad copy to capture leads. Focus on:
- Build trust through benefits
- Address pain points
- Clear offer/value
- Strong CTA (Download, Sign Up, Learn More)
Maximum 280 characters.`,
    
    sales: `Generate high-converting sales ad copy. Focus on:
- Scarcity or urgency
- Social proof if possible
- Price/value emphasis
- Clear purchase CTA
Maximum 280 characters.`,
    
    engagement: `Generate engaging community-focused ad copy. Focus on:
- Community/belonging angle
- Interactive element
- Conversation starter
- Authentic brand voice
Maximum 280 characters.`,
    
    appinstall: `Generate app download ad copy. Focus on:
- Key app features/benefits
- Number of downloads/users
- Ratings/reviews
- Download CTA
Maximum 280 characters.`
  },
  
  es: {
    awareness: `Genera un anuncio convincente para conciencia de marca que cree curiosidad y novedad. Enfócate en:
- Gancho que detenga el desplazamiento
- Destaca la personalidad única de la empresa
- Usa lenguaje/memes tendencia
- Crea FOMO sutilmente
Máximo 280 caracteres.`,
    
    traffic: `Genera anuncio que impulse clics. Enfócate en:
- Titular convincente que cree intriga
- Propuesta de valor clara
- CTA fuerte
- Urgencia o desencadenante de curiosidad
Máximo 280 caracteres.`,
    
    leads: `Genera anuncio para capturar leads. Enfócate en:
- Construir confianza a través de beneficios
- Aborda puntos débiles
- Oferta/valor clara
- CTA fuerte (Descargar, Inscribirse)
Máximo 280 caracteres.`,
    
    sales: `Genera anuncio de ventas de alto rendimiento. Enfócate en:
- Escasez o urgencia
- Prueba social si es posible
- Énfasis en precio/valor
- CTA de compra clara
Máximo 280 caracteres.`,
    
    engagement: `Genera anuncio enfocado en comunidad. Enfócate en:
- Ángulo de comunidad/pertenencia
- Elemento interactivo
- Iniciador de conversación
- Voz de marca auténtica
Máximo 280 caracteres.`,
    
    appinstall: `Genera anuncio de descarga de aplicación. Enfócate en:
- Características/beneficios clave
- Número de descargas/usuarios
- Calificaciones/reseñas
- CTA de descarga
Máximo 280 caracteres.`
  },
  
  fr: {
    awareness: `Générez une copie publicitaire convaincante pour la notoriété de la marque. Concentrez-vous sur:
- Accroche qui arrête le défilement
- Mettez en avant la personnalité unique de l'entreprise
- Utilisez le langage tendance/mèmes
- Créez du FOMO subtilement
Maximum 280 caractères.`,
    
    traffic: `Générez une copie publicitaire attrayante pour le trafic. Concentrez-vous sur:
- Titre convaincant qui crée l'intrigue
- Proposition de valeur claire
- CTA puissant
- Urgence ou déclencheur de curiosité
Maximum 280 caractères.`,
    
    leads: `Générez une copie publicitaire pour capturer des leads. Concentrez-vous sur:
- Construire la confiance par les avantages
- Abordez les points faibles
- Offre/valeur claire
- CTA puissant (Télécharger, S'inscrire)
Maximum 280 caractères.`,
    
    sales: `Générez une copie publicitaire de vente hautement convertissante. Concentrez-vous sur:
- Rareté ou urgence
- Preuve sociale si possible
- Emphase prix/valeur
- CTA d'achat clair
Maximum 280 caractères.`,
    
    engagement: `Générez une copie publicitaire communautaire. Concentrez-vous sur:
- Angle communauté/appartenance
- Élément interactif
- Starter de conversation
- Voix de marque authentique
Maximum 280 caractères.`,
    
    appinstall: `Générez une copie publicitaire de téléchargement d'application. Concentrez-vous sur:
- Caractéristiques/avantages clés
- Nombre de téléchargements/utilisateurs
- Évaluations/avis
- CTA de téléchargement
Maximum 280 caractères.`
  },
  
  de: {
    awareness: `Generieren Sie überzeugende Werbetexte für Markenbekanntheit. Konzentrieren Sie sich auf:
- Aufmerksamkeitshaken
- Einzigartige Unternehmensidentität
- Trendige Sprache/Memes
- Subtiles FOMO
Maximal 280 Zeichen.`,
    
    traffic: `Generieren Sie klickwürdigen Werbetexte. Konzentrieren Sie sich auf:
- Überzeugende Überschrift
- Klares Wertversprechen
- Starker CTA
- Dringlichkeit oder Neugierde
Maximal 280 Zeichen.`,
    
    leads: `Generieren Sie Werbetexte zur Lead-Generierung. Konzentrieren Sie sich auf:
- Vertrauen durch Vorteile aufbauen
- Schmerzpunkte adressieren
- Klares Angebot/Wert
- Starker CTA
Maximal 280 Zeichen.`,
    
    sales: `Generieren Sie hochkonvertierende Werbetexte. Konzentrieren Sie sich auf:
- Knappheit oder Dringlichkeit
- Sozialer Beweis
- Preis-/Wertschwerpunkt
- Klarer Kauf-CTA
Maximal 280 Zeichen.`,
    
    engagement: `Generieren Sie gemeinschaftsorientierte Werbetexte. Konzentrieren Sie sich auf:
- Gemeinschafts-/Zugehörigkeitswinkel
- Interaktives Element
- Gesprächsstarter
- Authentische Markenstimme
Maximal 280 Zeichen.`,
    
    appinstall: `Generieren Sie App-Download-Werbetexte. Konzentrieren Sie sich auf:
- Wichtige App-Funktionen/Vorteile
- Anzahl der Downloads/Benutzer
- Bewertungen/Rezensionen
- Download-CTA
Maximal 280 Zeichen.`
  },
  
  zh: {
    awareness: `生成引人注目的品牌意识广告文案。专注于：
- 吸引眼球的开场
- 突出独特的公司个性
- 使用流行语言/梗
- 微妙的制造担忧
最多280个字符。`,
    
    traffic: `生成点击率高的流量广告文案。专注于：
- 引人入胜的标题
- 清晰的价值主张
- 强有力的行动号召
- 紧迫感或好奇心触发
最多280个字符。`,
    
    leads: `生成捕获潜在客户的广告文案。专注于：
- 通过优势建立信任
- 针对痛点
- 清晰的报价/价值
- 强有力的行动号召
最多280个字符。`,
    
    sales: `生成高转化率销售广告文案。专注于：
- 稀缺性或紧迫感
- 社会证明
- 强调价格/价值
- 清晰的购买行动号召
最多280个字符。`,
    
    engagement: `生成社区参与型广告文案。专注于：
- 社区/归属感角度
- 互动元素
- 对话开场白
- 真实的品牌声音
最多280个字符。`,
    
    appinstall: `生成应用下载广告文案。专注于：
- 关键应用功能/优势
- 下载/用户数量
- 评分/评论
- 下载行动号召
最多280个字符。`
  },
  
  ar: {
    awareness: `إنشاء نسخة إعلانية مقنعة لبناء الوعي بالعلامة التجارية. التركيز على:
- خطاف يوقف التمرير
- تسليط الضوء على شخصية الشركة الفريدة
- استخدم اللغة والميمات الرائجة
- إنشاء FOMO بشكل دقيق
الحد الأقصى 280 حرفاً.`,
    
    traffic: `إنشاء نسخة إعلانية جذابة للنقرات. التركيز على:
- عنوان مقنع يثير الاهتمام
- اقتراح قيمة واضح
- دعوة قوية للعمل
- الاستعجالية أو المحفز الفضول
الحد الأقصى 280 حرفاً.`,
    
    leads: `إنشاء نسخة إعلانية لجذب العملاء المحتملين. التركيز على:
- بناء الثقة من خلال الفوائد
- معالجة نقاط الألم
- عرض/قيمة واضحة
- دعوة قوية للعمل
الحد الأقصى 280 حرفاً.`,
    
    sales: `إنشاء نسخة إعلانية عالية التحويل. التركيز على:
- الندرة أو الاستعجالية
- الإثبات الاجتماعي
- التركيز على السعر/القيمة
- دعوة واضحة للشراء
الحد الأقصى 280 حرفاً.`,
    
    engagement: `إنشاء نسخة إعلانية موجهة للمجتمع. التركيز على:
- زاوية المجتمع/الانتماء
- عنصر تفاعلي
- محفز الحوار
- صوت العلامة التجارية الأصلي
الحد الأقصى 280 حرفاً.`,
    
    appinstall: `إنشاء نسخة إعلانية لتحميل التطبيق. التركيز على:
- ميزات/فوائد التطبيق الرئيسية
- عدد التحميلات/المستخدمين
- التقييمات/المراجعات
- دعوة تحميل واضحة
الحد الأقصى 280 حرفاً.`
  },
  
  pt: {
    awareness: `Gere uma cópia publicitária convincente para consciência de marca. Foque em:
- Gancho que para o deslocamento
- Destaque a personalidade única da empresa
- Use linguagem/memes em tendência
- Crie FOMO subtilmente
Máximo 280 caracteres.`,
    
    traffic: `Gere cópia publicitária que atrai cliques. Foque em:
- Manchete convincente que cria intriga
- Proposta de valor clara
- CTA forte
- Urgência ou desencadeador de curiosidade
Máximo 280 caracteres.`,
    
    leads: `Gere cópia publicitária para capturar leads. Foque em:
- Construir confiança através de benefícios
- Abordar pontos de dor
- Oferta/valor clara
- CTA forte (Baixar, Inscrever-se)
Máximo 280 caracteres.`,
    
    sales: `Gere cópia publicitária de vendas de alta conversão. Foque em:
- Escassez ou urgência
- Prova social se possível
- Ênfase em preço/valor
- CTA de compra clara
Máximo 280 caracteres.`,
    
    engagement: `Gere cópia publicitária focada em comunidade. Foque em:
- Ângulo de comunidade/pertencimento
- Elemento interativo
- Iniciador de conversa
- Voz de marca autêntica
Máximo 280 caracteres.`,
    
    appinstall: `Gere cópia publicitária de download de aplicativo. Foque em:
- Características/benefícios principais do app
- Número de downloads/usuários
- Classificações/avaliações
- CTA de download
Máximo 280 caracteres.`
  },
  
  tr: {
    awareness: `Marka farkındalığı için ikna edici reklam metni oluşturun. Odaklanın:
- Kaydırmayı durduran kanca
- Şirketin benzersiz kişiliğini vurgulayın
- Trend dili/memleri kullanın
- Gizli FOMO oluşturun
Maksimum 280 karakter.`,
    
    traffic: `Tıklama oranı yüksek reklam metni oluşturun. Odaklanın:
- İlgilendirici başlık
- Net değer önerisi
- Güçlü CTA
- Aciliyet veya merak tetikleyicisi
Maksimum 280 karakter.`,
    
    leads: `Potansiyel müşteri kazanmak için reklam metni oluşturun. Odaklanın:
- Faydalar aracılığıyla güven oluşturun
- Acı noktalarını ele alın
- Net ticari teklif/değer
- Güçlü CTA (İndir, Kaydol)
Maksimum 280 karakter.`,
    
    sales: `Yüksek dönüşüm satış reklam metni oluşturun. Odaklanın:
- Kıtlık veya aciliyet
- Sosyal kanıt
- Fiyat/değer vurgusu
- Net satın alma CTA
Maksimum 280 karakter.`,
    
    engagement: `Topluluk odaklı reklam metni oluşturun. Odaklanın:
- Topluluk/ait olma açısı
- Etkileşimli öğe
- Sohbeti başlatıcı
- Otantik marka sesi
Maksimum 280 karakter.`,
    
    appinstall: `Uygulama indirme reklam metni oluşturun. Odaklanın:
- Anahtar uygulama özellikleri/faydaları
- İndirme/kullanıcı sayısı
- Derecelendirmeler/incelemeler
- İndirme CTA
Maksimum 280 karakter.`
  },
  
  hi: {
    awareness: `ब्रांड जागरूकता के लिए आकर्षक विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- स्क्रॉल को रोकने वाला हुक
- कंपनी की अद्वितीय व्यक्तित्व को उजागर करें
- ट्रेंडिंग भाषा/मेम्स का उपयोग करें
- सूक्ष्मता से FOMO बनाएं
अधिकतम 280 वर्ण।`,
    
    traffic: `क्लिक-योग्य विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- आकर्षक शीर्षक जो कौतूहल पैदा करता है
- स्पष्ट मूल्य प्रस्ताव
- मजबूत CTA
- आवश्यकता या जिज्ञासा ट्रिगर
अधिकतम 280 वर्ण।`,
    
    leads: `लीड कैप्चर करने के लिए विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- लाभों के माध्यम से विश्वास बनाएं
- दर्द के बिंदुओं को संबोधित करें
- स्पष्ट प्रस्ताव/मूल्य
- मजबूत CTA (डाउनलोड, साइन अप)
अधिकतम 280 वर्ण।`,
    
    sales: `उच्च रूपांतरण विक्रय विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- कमी या तत्काल आवश्यकता
- सामाजिक प्रमाण
- कीमत/मूल्य जोर
- स्पष्ट खरीद CTA
अधिकतम 280 वर्ण।`,
    
    engagement: `सामुदायिक केंद्रित विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- सामुदायिक/संबंधता कोण
- इंटरैक्टिव तत्व
- बातचीत शुरुआत
- प्रामाणिक ब्रांड वॉयस
अधिकतम 280 वर्ण।`,
    
    appinstall: `ऐप डाउनलोड विज्ञापन प्रति बनाएं। ध्यान केंद्रित करें:
- मुख्य ऐप सुविधाएं/लाभ
- डाउनलोड/उपयोगकर्ता संख्या
- रेटिंग/समीक्षाएं
- डाउनलोड CTA
अधिकतम 280 वर्ण।`
  },
  
  ru: {
    awareness: `Создавайте убедительные рекламные копии для узнаваемости бренда. Сосредоточьтесь на:
- Захватывающий крючок
- Подчеркните уникальность компании
- Используйте популярный язык/мемы
- Создавайте FOMO тонко
Максимум 280 символов.`,
    
    traffic: `Создавайте привлекательные рекламные копии. Сосредоточьтесь на:
- Убедительный заголовок
- Четкое предложение ценности
- Сильный CTA
- Срочность или триггер любопытства
Максимум 280 символов.`,
    
    leads: `Создавайте рекламные копии для захвата лидов. Сосредоточьтесь на:
- Построение доверия через преимущества
- Решение болевых точек
- Четкое предложение/ценность
- Сильный CTA (Загрузить, Подписаться)
Максимум 280 символов.`,
    
    sales: `Создавайте высококонвертирующие рекламные копии. Сосредоточьтесь на:
- Дефицит или срочность
- Социальное доказательство
- Акцент на цену/ценность
- Четкий CTA покупки
Максимум 280 символов.`,
    
    engagement: `Создавайте рекламные копии, ориентированные на сообщество. Сосредоточьтесь на:
- Угол сообщества/принадлежности
- Интерактивный элемент
- Запуск беседы
- Подлинный голос бренда
Максимум 280 символов.`,
    
    appinstall: `Создавайте рекламные копии для загрузки приложения. Сосредоточьтесь на:
- Ключевые функции/преимущества приложения
- Количество загрузок/пользователей
- Рейтинги/отзывы
- CTA загрузки
Максимум 280 символов.`
  }
};

// Fallback templates for offline usage
const FALLBACK_COPY = {
  en: {
    awareness: "Discover what others are talking about. Join our community today.",
    traffic: "Click to learn why thousands choose us.",
    leads: "Get exclusive insights. Sign up for free.",
    sales: "Limited time offer. Get 30% off today.",
    engagement: "What do you think? Share your thoughts below.",
    appinstall: "Download now and join 1M+ users."
  },
  es: {
    awareness: "Descubre de qué habla todo el mundo. Únete a nuestra comunidad.",
    traffic: "Haz clic para saber por qué nos eligen.",
    leads: "Obtén información exclusiva. Regístrate gratis.",
    sales: "Oferta limitada. Obtén 30% de descuento.",
    engagement: "¿Qué piensas? Comparte tu opinión.",
    appinstall: "Descarga ahora y únete a 1M+ usuarios."
  },
  fr: {
    awareness: "Découvrez ce dont tout le monde parle.",
    traffic: "Cliquez pour savoir pourquoi nous choisir.",
    leads: "Obtenez des insights exclusifs. Inscrivez-vous gratuitement.",
    sales: "Offre limitée. Obtenez 30% de réduction.",
    engagement: "Que pensez-vous ? Partagez votre avis.",
    appinstall: "Téléchargez maintenant et rejoignez 1M+ utilisateurs."
  },
  de: {
    awareness: "Entdecken Sie, wovon alle sprechen.",
    traffic: "Klicken Sie, um zu erfahren, warum Sie uns wählen.",
    leads: "Erhalten Sie exklusive Einblicke. Melden Sie sich kostenlos an.",
    sales: "Limitiertes Angebot. 30% Rabatt heute.",
    engagement: "Was denkst du? Teile deine Meinung.",
    appinstall: "Jetzt herunterladen und 1M+ Nutzer beitreten."
  },
  zh: {
    awareness: "发现其他人在谈论的话题。立即加入我们的社区。",
    traffic: "点击查看为什么数千人选择我们。",
    leads: "获取独家见解。免费注册。",
    sales: "限时优惠。今天享受30%折扣。",
    engagement: "你怎么看？分享你的想法。",
    appinstall: "现在下载，加入100万+用户。"
  },
  ar: {
    awareness: "اكتشف ما يتحدث عنه الجميع. انضم إلى مجتمعنا.",
    traffic: "انقر لمعرفة السبب في اختيارنا.",
    leads: "احصل على رؤى حصرية. سجل مجانا.",
    sales: "عرض محدود. احصل على خصم 30%.",
    engagement: "ما رأيك؟ شارك رأيك.",
    appinstall: "حمل الآن والحق بـ 1M+ مستخدم."
  },
  pt: {
    awareness: "Descubra o que todos estão falando.",
    traffic: "Clique para saber por que nos escolher.",
    leads: "Obtenha insights exclusivos. Inscreva-se gratuitamente.",
    sales: "Oferta limitada. Obtenha 30% de desconto.",
    engagement: "O que você acha? Compartilhe sua opinião.",
    appinstall: "Baixe agora e junte-se a 1M+ usuários."
  },
  tr: {
    awareness: "Herkesin konuştuğu şeyi keşfedin.",
    traffic: "Neden bizi seçtiğini öğrenmek için tıklayın.",
    leads: "Özel içgörüler alın. Ücretsiz kaydolun.",
    sales: "Sınırlı zaman teklifi. %30 indirim alın.",
    engagement: "Ne düşünüyorsun? Fikrini paylaş.",
    appinstall: "Şimdi indir ve 1M+ kullanıcı katıl."
  },
  hi: {
    awareness: "जानें दूसरे क्या कह रहे हैं।",
    traffic: "क्लिक करें और जानें क्यों हमें चुनें।",
    leads: "एक्सक्लूसिव इनसाइट्स पाएं। मुफ्त साइन अप करें।",
    sales: "सीमित समय का ऑफर। 30% डिस्काउंट पाएं।",
    engagement: "आपकी राय क्या है? अपना विचार साझा करें।",
    appinstall: "अभी डाउनलोड करें और 1M+ यूजर्स से जुड़ें।"
  },
  ru: {
    awareness: "Узнайте, о чем говорят все.",
    traffic: "Нажмите, чтобы узнать, почему нас выбирают.",
    leads: "Получите эксклюзивные идеи. Зарегистрируйтесь бесплатно.",
    sales: "Ограниченное предложение. Скидка 30%.",
    engagement: "Что вы думаете? Поделитесь своим мнением.",
    appinstall: "Загрузите сейчас и присоединитесь к 1M+ пользователям."
  }
};

/**
 * Generate ad copy using LocalAI
 * @param {Object} inputs - Campaign inputs (brand, goal, description, audience, etc.)
 * @param {string} language - Language code (en, es, fr, de, zh, ar, pt, tr, hi, ru)
 * @returns {Promise<{success: boolean, copy: string, message: string}>}
 */
const LANGUAGE_NAMES = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  zh: 'Chinese',
  ar: 'Arabic',
  pt: 'Portuguese',
  tr: 'Turkish',
  hi: 'Hindi',
  ru: 'Russian'
};

export async function generateAdCopy(inputs, language = 'en', options = {}) {
  try {
    // Get appropriate prompt for language and goal
    const goal = inputs.goal || 'awareness';
    const prompt = CREATIVE_PROMPTS[language]?.[goal] || CREATIVE_PROMPTS.en[goal];
    
    if (!prompt) {
      return generateFallbackCopy(inputs, language);
    }
    
    // Build full prompt with input context
    const fullPrompt = `${prompt}

  STRICT OUTPUT RULES:
  - Return ad copy only in ${LANGUAGE_NAMES[language] || 'English'}.
  - Do not translate to any other language.
  - Keep tone creative and conversion-focused for ${LANGUAGE_NAMES[language] || 'English'} speakers.
  - Keep output under 280 characters unless platform requires less.
  - Return plain text only (no JSON, no markdown, no bullets).

Brand: ${inputs.brand || 'Unknown Brand'}
Description: ${inputs.description || 'No description'}
Target Audience: ${inputs.audience || 'General audience'}
Platform: ${inputs.platform || 'Social media'}
Additional Notes: ${inputs.notes || 'None'}

Generate the ad copy now:`;

    // Try to call LocalAI
    const result = await callLocalAI(fullPrompt, options);
    
    if (result.success) {
      return {
        success: true,
        copy: cleanGeneratedCopy(result.copy),
        message: `✅ Generated in ${language.toUpperCase()} using LocalAI`,
        source: 'localai'
      };
    }
    
    // Fallback if LocalAI fails
    return generateFallbackCopy(inputs, language);
    
  } catch (error) {
    console.error('Error in generateAdCopy:', error);
    return generateFallbackCopy(inputs, language);
  }
}

/**
 * Call LocalAI API
 * LocalAI only (OpenAI-compatible LocalAI endpoint)
 * @param {string} prompt - The prompt to send
 * @param {Object} options - endpoint/model options
 * @returns {Promise<{success: boolean, copy: string}>}
 */
async function callLocalAI(prompt, options = {}) {
  const endpoint = options.endpoint || 'http://localhost:8080/v1/chat/completions';
  const model = options.model || 'mistral';

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 240
      })
    });

    if (!response.ok) {
      return { success: false, copy: '' };
    }

    const data = await response.json();
    const copy = parseAIResponse(data);

    if (copy && copy.trim().length > 0) {
      return { success: true, copy };
    }
  } catch (e) {
    return { success: false, copy: '' };
  }

  return { success: false, copy: '' };
}

/**
 * Parse LocalAI response payload
 */
function parseAIResponse(data) {
  try {
    return data.choices?.[0]?.message?.content || data.response || '';
  } catch (e) {
    return '';
  }
}

function cleanGeneratedCopy(copy) {
  return String(copy)
    .replace(/^```[a-zA-Z]*\n?/g, '')
    .replace(/```$/g, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

/**
 * Generate fallback ad copy when LocalAI unavailable
 * Uses pre-written templates for all languages
 */
export function generateFallbackCopy(inputs, language = 'en') {
  const goal = inputs.goal || 'awareness';
  const fallback = FALLBACK_COPY[language]?.[goal] || FALLBACK_COPY.en[goal];
  
  return {
    success: true,
    copy: fallback,
    message: `ℹ️ LocalAI unavailable. Using template (${language.toUpperCase()})`,
    source: 'fallback'
  };
}

/**
 * Simulate thinking delay for UX
 * @param {number} ms - Milliseconds to delay
 */
export function simulateThinkingDelay(ms = 1500) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default {
  generateAdCopy,
  generateFallbackCopy,
  simulateThinkingDelay,
  CREATIVE_PROMPTS,
  FALLBACK_COPY
};
