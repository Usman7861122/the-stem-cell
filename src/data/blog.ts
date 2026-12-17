// Blog posts. Add a new post by adding one object to `posts` (newest first is handled by the sort below).
// Copy is written in plain English. Keep claims careful: "may", "can", and "results vary".
// TODO: Dr. Cole should review both posts before they are promoted.

export type PostSection = {
  h: string;
  /** Paragraphs. Simple HTML such as <a> links is allowed (own content only). */
  p?: string[];
  list?: string[];
  listTitle?: string;
};

export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  date: string; // ISO date
  readTime: string;
  category: string;
  /** Key in getPhotos() used for the cover image. */
  photo: 'blogSarasota' | 'blogVenice' | 'blogExosome' | 'consultation' | 'ultrasound' | 'building' | 'hormoneActive' | 'doctorPortrait';
  /** Clinic this post is about. Leave out for posts that cover both clinics. */
  clinicId?: 'sarasota' | 'venice'; // omit when the post covers both clinics
  keyPoints: string[];
  sections: PostSection[];
  faqs: { q: string; a: string }[];
};

const rawPosts: Post[] = [
  {
    slug: 'stem-cell-therapy-sarasota-fl',
    title: 'Stem Cell Therapy in Sarasota, FL: A Simple Guide',
    metaTitle: 'Stem Cell Therapy in Sarasota, FL: A Simple Guide',
    metaDescription:
      'What stem cell therapy is, who asks about it, and what a visit looks like at our Sarasota clinic. Plain answers from a physician-led team.',
    excerpt:
      'Thinking about stem cell therapy for sore knees, hips or shoulders? Here is what it is, what a visit looks like, and the questions to ask before you decide.',
    date: '2026-12-17',
    readTime: '6 min read',
    category: 'Stem Cell Therapy',
    photo: 'blogSarasota',
    clinicId: 'sarasota',
    keyPoints: [
      'Stem cell therapy is a regenerative approach that aims to support the body’s own healing.',
      'It is most often discussed for joint pain, stiffness and slow recovery.',
      'It is not right for everyone, and results vary. Only an exam can tell if it fits you.',
      'Our Sarasota clinic is at 4071 Bee Ridge Rd., Suite #101.',
    ],
    sections: [
      {
        h: 'What is stem cell therapy?',
        p: [
          'Stem cells are the body’s repair cells. They can turn into other kinds of cells and help send signals that guide healing. Stem cell therapy, also called regenerative medicine, is built on that idea. The goal is to support the natural healing of tissue such as joints, tendons and cartilage.',
          'It is not a magic fix, and it does not work the same way for everyone. A good provider will tell you that on day one.',
        ],
      },
      {
        h: 'Why do people in Sarasota ask about it?',
        p: [
          'Life in Southwest Florida is active. People walk the beach, play golf, tennis and pickleball, garden, and travel. When a knee, hip or shoulder starts to hurt, it can get in the way of all of that.',
          'Many people come to us after other care did not help enough. Others want to know if there is an option to consider before surgery, or they want to delay it. These are fair questions, and they deserve a straight answer.',
        ],
      },
      {
        h: 'What problems do we talk about?',
        p: ['People most often ask us about:'],
        list: [
          'Ongoing knee, hip or shoulder pain',
          'Stiff or aching joints',
          'Wear-and-tear (osteoarthritis) symptoms',
          'An old sports or work injury',
          'Pain that limits walking or exercise',
          'Slow recovery after activity',
        ],
      },
      {
        h: 'What happens at a visit?',
        p: [
          'Nothing is rushed. We explain each step before it happens. A visit usually follows four steps:',
        ],
        list: [
          'Consultation: we listen to your story, your pain and your goals.',
          'Exam and imaging: we examine the area and review your scans. We use ultrasound where it helps.',
          'Personal plan: your physician explains the options, the possible benefits and the risks.',
          'Follow-up: we check your progress and change the plan over time.',
        ],
      },
      {
        h: 'Questions to ask any clinic',
        p: ['Before you choose any stem cell provider, ask these questions. You should get clear answers.'],
        list: [
          'What exactly will be used, and where does it come from?',
          'What is its regulatory status with the FDA? The rules depend on the product and how it is used.',
          'Who will treat me, and what are their qualifications?',
          'What are the possible risks and side effects?',
          'What results are realistic for my condition? What if it does not help?',
          'What does the full plan cost, including follow-up?',
        ],
      },
      {
        h: 'Be realistic about results',
        p: [
          'Research on regenerative care is still growing. Some people feel better and others do not. Results vary and are not guaranteed. Stem cell therapy may not be the right choice for every condition, and sometimes the honest answer is another kind of care. We will tell you if that is the case.',
        ],
      },
      {
        h: 'Other options we offer',
        p: [
          'Joint pain is often only one part of the picture. Depending on your goals, your physician may also talk with you about <a href=\'/exosome-therapy/\'>exosome therapy</a>, <a href=\'/peptide-therapy/\'>peptide therapy</a> or <a href=\'/hormone-therapy/\'>hormone therapy</a>. You can read more about <a href=\'/stem-cell-therapy/\'>stem cell therapy at our clinics</a> too.',
        ],
      },
      {
        h: 'Visit our Sarasota clinic',
        p: [
          'Our Sarasota clinic is at 4071 Bee Ridge Rd., Suite #101, Sarasota, FL 34233. We see people from Sarasota, Siesta Key, Gulf Gate, Lakewood Ranch, Osprey and nearby. See the <a href=\'/locations/sarasota/\'>Sarasota clinic page</a> for hours and directions, or call (941) 371-7171 to book a consultation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is stem cell therapy available in Sarasota?',
        a: 'Yes. The Stem Cell Institute offers physician-led stem cell therapy consultations at our Sarasota clinic, 4071 Bee Ridge Rd., Suite #101. Your physician will explain whether it may suit you.',
      },
      {
        q: 'Who may be a candidate?',
        a: 'People with joint pain, stiffness or injury that has not improved enough with other care may be candidates. Only a medical evaluation can tell if it is right for you.',
      },
      {
        q: 'Is it painful?',
        a: 'Most people describe mild discomfort during the visit. Your physician will explain what to expect before you decide.',
      },
      {
        q: 'Is stem cell therapy approved by the FDA?',
        a: 'Regulation of regenerative products depends on the product and how it is used. Your physician will explain what is and is not FDA-approved. Results vary and are not guaranteed.',
      },
      {
        q: 'How do I book a visit?',
        a: 'Call (941) 371-7171 or send a request through the contact form. Our team will find a time that works for you.',
      },
    ],
  },
  {
    slug: 'stem-cell-therapy-venice-fl',
    title: 'Stem Cell Therapy in Venice, FL: What to Know Before You Go',
    metaTitle: 'Stem Cell Therapy in Venice, FL: What to Know First',
    metaDescription:
      'Joint pain in Venice, FL? Learn how stem cell therapy works, how to pick a provider, and what to expect at our Venice clinic on Commercial Ct.',
    excerpt:
      'Looking for stem cell therapy in Venice, FL? Learn how to prepare, how to choose a provider you can trust, and what to expect at our Venice clinic.',
    date: '2026-12-17',
    readTime: '6 min read',
    category: 'Stem Cell Therapy',
    photo: 'blogVenice',
    clinicId: 'venice',
    keyPoints: [
      'Stem cell therapy aims to support the body’s own repair of tissue such as joints and tendons.',
      'Good providers explain the product, the risks and what is realistic, in plain words.',
      'Bring your scans and a list of your medicines to make your first visit more useful.',
      'Our Venice clinic is at 389 Commercial Ct, Venice, FL 34292.',
    ],
    sections: [
      {
        h: 'A short, plain answer',
        p: [
          'Stem cell therapy is a regenerative approach. It aims to support your body’s natural healing in tissue that is worn or hurt, such as a knee, hip, shoulder or tendon. It is a medical treatment, so the first step is always an exam and a talk with a physician.',
        ],
      },
      {
        h: 'Who asks about it in the Venice area?',
        p: [
          'We meet people from Venice, Nokomis, Osprey, North Port, Englewood and nearby. They have different lives, but their stories sound alike. A joint hurts. It slows down walks, golf, gardening, fishing or time with grandchildren. Rest and other care have not helped enough.',
          'Some want to know if there is something to consider before surgery. Some simply want a second opinion from a physician who will take the time to explain.',
        ],
      },
      {
        h: 'Stem cell therapy and other options',
        p: [
          'Regenerative care is one choice among many. Depending on your problem, physical therapy, medicine, injections, bracing or surgery may be better. Your physician should help you compare them honestly.',
          'Stem cell therapy is not the right answer for every condition. If we think another path is better for you, we will say so.',
        ],
      },
      {
        h: 'How to get ready for your first visit',
        p: ['A little preparation makes your visit more useful:'],
        list: [
          'Bring any X-rays, MRI reports or other scans you have.',
          'Write down a list of your medicines and past treatments.',
          'Note when the pain started and what makes it better or worse.',
          'Think about your goal. For example, “walk the beach without pain.”',
          'Write down your questions. We are happy to answer all of them.',
        ],
      },
      {
        h: 'What happens at our Venice clinic',
        p: ['Your visit follows a clear path, and we explain each step before it happens:'],
        list: [
          'We talk about your history, your pain and your goals.',
          'We examine the area and review your imaging. Ultrasound may be used where it helps.',
          'Your physician explains your options, the possible benefits and the risks.',
          'If a plan makes sense, we set up your care and follow-up close to home.',
        ],
      },
      {
        h: 'How to choose a provider you can trust',
        p: ['Stem cell care is a growing field, so it pays to be careful. Look for a provider who:'],
        list: [
          'Is a licensed physician and explains who will treat you',
          'Tells you what is used, where it comes from and its FDA status',
          'Talks about risks and limits, not only the good news',
          'Does not promise a cure or a fixed result',
          'Gives you time and does not pressure you to decide on the spot',
        ],
      },
      {
        h: 'What you can expect to feel',
        p: [
          'Most people describe mild discomfort during a visit. Afterwards, your physician will tell you what to do and what to avoid, and when to come back. Results vary from person to person and are not guaranteed.',
        ],
      },
      {
        h: 'More care under one roof',
        p: [
          'Many patients also ask about <a href=\'/exosome-therapy/\'>exosome therapy</a>, <a href=\'/peptide-therapy/\'>peptide therapy</a>, <a href=\'/hormone-therapy/\'>hormone therapy</a> or our <a href=\'/miracle-medical-spa/\'>MIRACLE Medical Spa</a> machines. You can read more about <a href=\'/stem-cell-therapy/\'>stem cell therapy</a> on our treatment page.',
        ],
      },
      {
        h: 'Visit our Venice clinic',
        p: [
          'Our Venice clinic is at 389 Commercial Ct, Venice, FL 34292. See the <a href=\'/locations/venice/\'>Venice clinic page</a> for hours and directions, or call (941) 371-7171 to book a consultation.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you offer stem cell therapy in Venice, FL?',
        a: 'Yes. The Stem Cell Institute offers physician-led stem cell therapy consultations at our Venice clinic, 389 Commercial Ct. Your physician will explain whether it may suit you.',
      },
      {
        q: 'Will stem cell therapy replace surgery?',
        a: 'For some people, regenerative care may be an option to consider before surgery. It is not right for every condition, and your physician will tell you honestly.',
      },
      {
        q: 'How many visits will I need?',
        a: 'It depends on your condition and your plan. Your physician will explain what to expect after your exam.',
      },
      {
        q: 'What should I bring to my first visit?',
        a: 'Bring any scans or reports, a list of your medicines, and your questions. This helps your physician give you clear answers.',
      },
      {
        q: 'How do I book a visit in Venice?',
        a: 'Call (941) 371-7171 or send a request through the contact form. Our team will find a time that works for you.',
      },
    ],
  },
  {
    slug: 'exosome-therapy-vs-stem-cell-therapy',
    title: 'Exosome Therapy vs. Stem Cell Therapy: What Is the Difference?',
    metaTitle: 'Exosome vs Stem Cell Therapy: The Difference Explained',
    metaDescription:
      'Exosome therapy and stem cell therapy are not the same. Learn the difference in plain English, plus what to ask before you book in Sarasota or Venice, FL.',
    excerpt:
      'Exosomes and stem cells often come up in the same conversation, but they are not the same thing. Here is a simple guide to the difference and the questions to ask.',
    date: '2026-12-17',
    readTime: '5 min read',
    category: 'Exosome Therapy',
    photo: 'blogExosome',
    keyPoints: [
      'Stem cells are living repair cells. Exosomes are tiny messenger packets that cells release.',
      'Exosome therapy is newer, and the rules around it are still changing.',
      'Neither one is right for everyone. Your physician decides after an exam.',
      'Always ask what is used, where it comes from and what the FDA says about it.',
    ],
    sections: [
      {
        h: 'The short answer',
        p: [
          'Stem cells and exosomes are related, but they are different things. A stem cell is a living cell. An exosome is a tiny package that a cell releases. Think of a stem cell as a worker, and an exosome as a message that worker sends.',
        ],
      },
      {
        h: 'What are stem cells?',
        p: [
          'Stem cells are the body’s repair cells. They can turn into other kinds of cells and send signals that guide healing. <a href=\'/stem-cell-therapy/\'>Stem cell therapy</a> aims to support the natural healing of tissue such as joints, tendons and cartilage.',
        ],
      },
      {
        h: 'What are exosomes?',
        p: [
          'Exosomes are very small packets that cells release. They carry signals, such as proteins, from one cell to another. They are not cells, and they are not alive.',
          'Researchers are interested in exosomes because these signals may play a part in how the body communicates and repairs itself. <a href=\'/exosome-therapy/\'>Exosome therapy</a> is built on that idea.',
        ],
      },
      {
        h: 'The main differences',
        p: ['Here is a simple way to compare them:'],
        listTitle: 'Side by side',
        list: [
          'What it is: stem cells are living cells; exosomes are tiny messenger packets.',
          'What it aims to do: stem cell therapy aims to support repair in tissue; exosome therapy aims to pass along helpful signals.',
          'How new it is: stem cell care has been studied for longer; exosome care is newer, with less research behind it.',
          'Rules: both are regulated, and the rules depend on the product and how it is used.',
        ],
      },
      {
        h: 'What we know, and what we do not',
        p: [
          'Exosome therapy is a young field. Research is growing, but there is still much to learn. The FDA has said that it has not approved exosome products for use, so it is important to ask your provider to explain exactly what is used and why.',
          'Be careful with any clinic that promises results. Results vary from person to person and are not guaranteed.',
        ],
      },
      {
        h: 'Which one might fit you?',
        p: [
          'There is no single best choice. It depends on your health, your goals and what is causing your problem. For some people, neither is the right answer, and another kind of care is better. Only an exam and a talk with a physician can tell.',
          'At The Stem Cell Institute, your physician reviews your history, explains your options in plain words, and tells you honestly what may help and what may not.',
        ],
      },
      {
        h: 'Questions to ask before you book',
        list: [
          'What exactly will be used, and where does it come from?',
          'What is its regulatory status with the FDA?',
          'What research supports it for my problem?',
          'What are the possible risks and side effects?',
          'What results are realistic? What if it does not help?',
          'What will the full plan cost, including follow-up?',
        ],
      },
      {
        h: 'See us in Sarasota or Venice',
        p: [
          'We have two clinics: 4071 Bee Ridge Rd., Suite #101 in <a href=\'/locations/sarasota/\'>Sarasota</a>, and 389 Commercial Ct in <a href=\'/locations/venice/\'>Venice</a>. Call (941) 371-7171 to book a consultation. You may also like our guides to <a href=\'/blog/stem-cell-therapy-sarasota-fl/\'>stem cell therapy in Sarasota</a> and <a href=\'/blog/stem-cell-therapy-venice-fl/\'>stem cell therapy in Venice</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is exosome therapy the same as stem cell therapy?',
        a: 'No. Stem cells are living cells. Exosomes are tiny packets of signals that cells release. They are different, although they are related.',
      },
      {
        q: 'Is exosome therapy approved by the FDA?',
        a: 'The FDA has said it has not approved exosome products for use. Your physician will explain what is used and what is known about it. Results vary and are not guaranteed.',
      },
      {
        q: 'Which is better, exosomes or stem cells?',
        a: 'Neither is better for everyone. The right choice depends on your health and your goals. Your physician will explain your options after an exam.',
      },
      {
        q: 'Can I have both?',
        a: 'Some people may talk with their physician about more than one option. Your physician will tell you what makes sense for you.',
      },
      {
        q: 'How do I book a visit?',
        a: 'Call (941) 371-7171 or send a request through the contact form. We will find a time at our Sarasota or Venice clinic.',
      },
    ],
  },
];

export const posts: Post[] = [...rawPosts].sort((a, b) => b.date.localeCompare(a.date));
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
