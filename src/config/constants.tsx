const profile = {
  name: 'Gangeshwar Krishnamurthy',
  title: 'Gangeshwar Krishnamurthy | Co-Founder & CTO @ MindFi (Y Combinator S21) | Singapore',
  description:
    'a software architect, platform engineer and a product manager interested in building software products that are delightful and scalable. YC founder based in Singapore',
  image: '/profile.jpg',
  username: 'gangeshwark',
  links: {
    email: 'mailto:me@gangeshwark.com',
    github: 'https://github.com/gangeshwark',
    twitter: 'https://x.com/gangeshwark',
    linkedin: 'https://linkedin.com/in/gangeshwark',
  },
}

export const constants = {
  profile,
  site: import.meta.env.SITE,

  links: {
    internal: [
      { name: 'Home', link: '/' },
      { name: 'Publications', link: '/publications/' },
      // { name: 'Blog', link: '/blog/' },
    ],
    external: [
      { name: 'Email', link: profile.links.email },
      { name: 'GitHub', link: profile.links.github },
      { name: 'X', link: profile.links.twitter },
      { name: 'LinkedIn', link: profile.links.linkedin },
    ],
  },

  publications: [
    {
      name: 'SocCogCom at Semeval-2020 task 11: characterizing and detecting propaganda using sentence-level emotional salience features',
      description: 'SEMEVAL 2020',
      link: 'https://arxiv.org/abs/2008.13012',
      using: ['Gangeshwar Krishnamurthy, Raj Kumar Gupta, Yinping Yang'],
    },
    {
      name: 'Variational Fusion for Multimodal Sentiment Analysis',
      description: 'pre-print - arxiv',
      link: 'https://arxiv.org/abs/1908.06008',
      using: [
        'Navonil Majumder, Soujanya Poria, Gangeshwar Krishnamurthy, Niyati Chhaya, Rada Mihalcea, Alexander Gelbukh',
      ],
    },
    {
      name: 'Multi-task Learning for Detecting Stance in Tweets',
      description: 'CICLing 2019',
      link: '/papers/CICLING_Multi_task_Stance.pdf',
      using: ['Devamanyu Hazarika*, Gangeshwar Krishnamurthy*, Soujanya Poria, Roger Zimmermann.'],
    },
    {
      name: 'Modeling Inter-Aspect Dependencies for Aspect-Based Sentiment Analysis.',
      description: 'NAACL-HLT 2018',
      link: 'https://aclanthology.org/N18-2043/',
      using: [
        'Devamanyu Hazarika, Soujanya Poria, Prateek Vij, Gangeshwar Krishnamurthy, Erik Cambria, Roger Zimmermann.',
      ],
    },
    {
      name: 'A Deep Learning Approach for Multimodal Deception Detection.',
      description: 'CICLing 2018',
      link: 'https://arxiv.org/pdf/1803.00344.pdf',
      using: ['Gangeshwar Krishnamurthy, Navonil Majumder, Soujanya Poria, Erik Cambria.'],
    },
    {
      name: 'On Human-like Performance Artificial Intelligence - A Demonstration Using an Atari Game',
      description: 'ICAIS 2019',
      link: '/papers/On-Human-like-Performance-Artificial-Intelligence-HSB-XY-TQ-GK-FL-final.pdf',
      using: ['Seng Beng Ho, Xiwen Yang, Gangeshwar Krishnamurthy, Therese Quieta, Fiona Liausvia.'],
    },
    {
      name: 'Towards Verifying Semantic Roles Co-occurrence',
      description: 'pre-print - arxiv',
      link: 'https://arxiv.org/abs/1810.03875',
      using: ['Aliaksandr Huminski, Hao Zhang, Gangeshwar Krishnamurthy.'],
    },
  ],
}
