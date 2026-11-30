export const controlsContent = [
  {
    id: 'essential',
    enableSwitcher: false,
    content: {
      default: {
        title: 'Strictly Necessary',
        description:
          'These are cookies that are required to properly operate our website or provide necessary functions relating to the services you request. They include, for example, cookies enabling you to securely log into our website, subscribe to our services or make use of e-billing services.',
        activeText: 'Always active',
      },
      zh: {
        title: '严格必要类',
        description:
          '此类 cookie 是网站正常运行或提供您所请求相关服务而不可或缺的组成部分。例如：支持您安全登录网站、订阅服务或使用电子账单服务的 cookies。',
        activeText: '默认接受',
      },
      ja: {
        title: '必須',
        description:
          '当社のウェブサイトを適切に運営し、ユーザーが求めるサービスに関連する機能を提供するために必須のクッキーもあります。これらのクッキーは、当社のウェブサイトに安全にログインし、当社のサービスに登録し、電子請求書を使用するために必要です。',
        activeText: '常に有効',
      },
    },
  },
  {
    id: 'functionality',
    enableSwitcher: true,
    content: {
      default: {
        title: 'Functional',
        description:
          'These cookies enable helpful but non-essential website functions that improve your website experience. By recognizing you when you return to our website, they may, for example, allow us to personalize our content for you, greet you by name, or remember your preferences (for example, your choice of language or region).',
      },
      zh: {
        title: '功能类',
        description:
          '此类 cookie 有助于非必需的网站功能，并能够提升您的浏览体验。例如，此类 cookies 可在您再次访问我们的网站时识别您的身份，从而实现个性化内容、以姓名问候或记住您的偏好设置（如语言或地区选择）。',
      },
      ja: {
        title: '機能的',
        description:
          'これらのクッキーは、ウェブサイトの利用改善に役立ちますが、不可欠ではありません。ウェブサイトに再度アクセスしたユーザーを認識することにより、ユーザーに合わせてコンテンツを設定し、ユーザーの名前を使って挨拶をし、ユーザーの設定を記憶します（例：使用言語や地域の選択など）。',
      },
    },
  },
  {
    id: 'performance',
    enableSwitcher: true,
    content: {
      default: {
        title: 'Performance',
        description:
          'These cookies allow us and our third-party service providers to understand how visitors move around our website by anonymously collecting and reporting information. This helps us improve how our website works by, for example, ensuring that users can easily find what they need on our website.',
      },
      zh: {
        title: '性能类',
        description:
          '此类 cookies 通过匿名收集和报告信息，帮助我们及第三方服务提供商了解访客在网站上的浏览路径。这有助于我们优化网站性能，例如确保用户能轻松找到所需内容。',
      },
      ja: {
        title: 'パフォーマンス',
        description:
          '当社およびサードパーティープロバイダーは、匿名ユーザーがアクセスしたウェブサイトの領域や、情報の収集および報告の方法を理解するためにこれらのクッキーを使用します。ユーザーがウェブサイト上で必要な情報を見つけやすくするなど、ウェブサイトの改善に役立ちます。',
      },
    },
  },
  {
    id: 'advertising',
    enableSwitcher: true,
    content: {
      default: {
        title: 'Advertising',
        description:
          'These cookies support advertising related functions by tracking your activity - such as pages visited, links followed, and videos viewed - to help make ads and content more relevant to your interests. This information may also be shared with third parties for similar purposes.',
      },
      zh: {
        title: '广告类',
        description:
          '此类 cookies 通过追踪您的活动（如访问页面、点击链接、观看视频）支持广告相关功能，使广告和内容更符合您的兴趣。出于类似目的，此类信息也可能会与第三方共享。',
      },
      ja: {
        title: '広告',
        description:
          'これらのクッキーは、ユーザーの活動（アクセスしたページ、フォローしたリンク、視聴した動画など）をトラッキングして広告関連の機能をサポートし、ユーザーの好みに合った広告やコンテンツを表示するのに役立ちます。この情報は同様の目的のためにサードパーティーと共有されることがあります。',
      },
    },
  },
];

export const content = {
  default: {
    notification: {
      title:
        'We use cookies across our websites to provide you with a better online experience',
      body1:
        'To learn more about how we use cookies, please see our <a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">Privacy Policy</a>.',
      body2:
        'You can choose to accept all cookies, reject all non-essential cookies, or manage your preferences.',
      buttonManage: 'Manage preferences',
      buttonAcceptEssential: 'Accept essential cookies only',
      buttonAcceptAll: 'Accept all',
    },
    manager: {
      title: 'Privacy choices',
      body1:
        'Our websites use cookies to enhance your user experience, remember your preferences, personalize content and ads, measure campaign effectiveness, and analyze site traffic. Some of these cookies transmit information to third parties. Our <a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">Privacy Policy</a> provides more information about our cookie use and how you can update your choices.',
      body2:
        'You can choose not to allow some types of cookies, by managing your preferences at any time:',
      acceptAll: 'Accept all',
      SavePreferences: 'Save preferences',
    },
  },

  zh: {
    notification: {
      title: '我们在网站上使用 cookies 为您提供更佳的在线体验',
      body1:
        '如需了解我们如何使用 cookies 的详细信息，请参阅我们的<a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">隐私政策</a>。',
      body2: '您可以选择接受所有 cookies、拒绝所有非必要 cookies，或管理您的偏好设置。',
      buttonManage: '管理偏好设置',
      buttonAcceptEssential: '仅接受必要 cookies',
      buttonAcceptAll: '接受所有 cookies',
    },
    manager: {
      title: '隐私选项',
      body1:
        '我们的网站使用 cookies 来提升您的用户体验、记住您的偏好、个性化内容和广告、衡量活动效果以及分析网站流量。部分 cookies 会将信息传输给第三方。我们的<a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">隐私政策</a>提供了有关 cookie 使用规则以及您如何更新选项的详细信息。',
      body2: '您可以随时通过管理偏好设置选择拒绝某些类型的 cookies：',
      acceptAll: '接受所有',
      SavePreferences: '保存偏好设置',
    },
  },

  ja: {
    notification: {
      title: '当社は優れたオンラインエクスペリエンスを提供するために、ウェブサイト上でクッキーを使用しています',
      body1:
        'クッキーの使用方法については、当社の<a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">プライバシーポリシー</a>をご覧ください。',
      body2: 'すべてのクッキーを受け入れたり、必要のないクッキーは拒否でき、ユーザーがクッキーを管理することもできます。',
      buttonManage: '設定を管理する',
      buttonAcceptEssential: '必要なクッキーのみ受け入れる',
      buttonAcceptAll: 'すべてを受け入れる',
    },
    manager: {
      title: 'プライバシーの選択',
      body1:
        '当社はクッキーを使用してユーザーエクスペリエンスを強化し、ユーザーの設定を記憶し、コンテンツや広告を個人向けに設定し、キャンペーンの効果を測定し、サイトのトラフィックを分析します。クッキーの中にはサードパーティーに情報を送信するものもあります。当社のクッキーの使用法、ユーザーの選択の更新方法については、当社の<a href="https://ubuntu.com/legal/data-privacy?cp=hide#cookies">プライバシーポリシー</a>をご覧ください。',
      body2: 'クッキー設定を管理することにより、特定タイプのクッキーを受け入れないこともできます。',
      acceptAll: 'すべてを受け入れる',
      SavePreferences: '設定を保存する',
    },
  },
};
