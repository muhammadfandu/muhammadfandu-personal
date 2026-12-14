import { StaticImageData } from 'next/image';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
  featuredImage?: string | StaticImageData;
  photoCredit?: string;
  photoCreditUrl?: string;
  sourceUrl?: string;
  visualAccent?: 'teal' | 'slate' | 'amber';
  published: boolean;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'when-user-product-meets',
    slug: 'when-user-product-meets',
    title: 'When User & Product Meets',
    excerpt:
      'A study of user onboarding methods—from guided tours and progressive disclosure to thoughtful empty states that earn user trust from the very first visit.',
    content: [
      'A study of user onboarding methods.',
      'Imagine you are visiting a completely new place you have never visited before. You arrived just knowing that this place is a famous landmark worth visiting, you have watched vlogs and articles about the beauty of the place you are now, and it is finally the time to enjoy it first hand.',
      'As you step off the bus, you are greeted with a familiar view you recall from that vlogs, but then realization hits you, “where do I have to go from here?” you ask yourself. You already shortlisted places you want to go, you checked the maps on your phone, it quite far from your current place. It is possible to walk there, but is it really the best way to go? You don’t see any other public transportation passing by either, so you decided to walk.',
      'After 10 minutes of walking, a couple of wrong turns and detour, you arrive at your destination, a bit tired but you feel its worth the walk. As you approach the place you notice the crowds get more and more denser. This place is really packed, you thought to yourself as you see another big bus stopping to drop more crowds to the area. “I think I should visit at different time of the day”, you say to yourself. Nonetheless, here you are so you decide to enjoy the place as much as you can. Time fly by and you decide to visit your next destination, then you realize again, do I have to walk there again? Including possible wrong turns and crowded place there are? You get a bit dizzy just from the though, so you decide to chill off a bit and find yourself a nice spot to drink, only to realize, there is no drink stall in sight.',
      'Okay, enough with the imagination, you are infront of your computer, trying to open a new web product you heard from your coworker maybe worth looking at. It is your first time to access this web product, and perhaps similar to our imagination before, you only have another youtube video and certain blog writing reviewing this web product in general. To your dismay, the video and blog were made from last year, and the web product you are looking at now have quite a lot of changes, and so you decide to go on exploring by yourself.',
      '## User Onboarding',
      'Now let’s talk about how we can help a certain stranger visiting your web product from experiencing similar or worse confusion as our imaginary (or perhaps real) scenario above.',
      'It can be called “Guided Tour” or “Product Tour” or as a broader concept called “User Onboarding”. Sometimes it deals with walkthrough of the web product that users will go through to learn its functions and how best to use it. This can take form in a single tour that explains core function of the product, or a collection of tours that each focus on different features of the product. And the core of it all is to educate the user to best use the web product, making it as easily accessible and digestible as possible for the user.',
      'As the product developer or owner, it might be very obvious as how to use and navigate around the product, but we also need to realize dor a complete stranger it may be a different scenario. Studies and researchs shows that gaining user trust since beginning is extremely important.',
      'Research shows that nearly one in four users will abandon a mobile app after using it just once. Other case, Intranet software platform, Twine, cut their drop-off rate of 65% by more than half by incorporating meaningful onboarding experience. From Des Traynor, CSO @ Intercom, when Microsoft asked their users what they wanted added to Office, they found 90% of the requested features were already there.',
      'Those research points out that it is essential to help user understand how everything works and learn about the value of the product from their first interaction with the product. User expect the product to behave as they intended and used to improve their life in the right and expected way. Thus, onboarding is very important to engage users and create an unforgettable first experience. As quoted from Jane Portman @UIBreakfast: “Any user onboarding is all about psychology: the early feeling of success and accomplishment will make the user come back”.',
      '## What kind of onboardings out there?',
      'As we previously talked a bit, user onboarding comes in many shape and size, each with their own pros and cons, suited for ranging personas of user. Below is a simple summary of some of those:',
      '### Guided Tour',
      'A guided tour is a walkthrough of your app, that your user will go through to learn its functions, values, features, and how best to use it. Something like if you visit a new place and there is a tour guide guiding you through the location.',
      '![Example of a Guided Tour](/assets/blog/onboarding-guided-tour.gif|Example of a Guided Tour, courtesy of userguiding.com)',
      '### Progressive Onboarding',
      'A progressive onboarding process lets the user discover the app by themselves and presents information as they use the app. It doesn’t overwhelm the user, only shows the next step and next related feature, it also lets the user decide.',
      '![Duolingo onboarding process](/assets/blog/onboarding-progressive.jpg|Duolingo onboarding process, image courtesy of toptal.com/designers)',
      '### Empty State',
      'Empty state is how your UI looks when there’s no content yet. A good empty state should tell the user what kind of content will appear, teaches the user how to add content, encourages the user to add content.',
      '![Slack empty state implementation](/assets/blog/onboarding-empty-state.jpg|Slack empty state implementation, image courtesy of uxstudioteam.com)',
      '## Conclusion',
      'User guide is a user onboarding solution that can be used to create guided web and product tours to help user understand the application since their first visit. Apply user research and rigorous user testing to figure out whether the right approach for your context is a quick introduction tutorial or a deeper guided experience for first-time users. Complex onboarding patterns require a lot of developer effort and can present their own minefield of technical concerns.',
      'Various method of user onboarding have their own pros and cons, what needed to be considered the most is how easy is the method to be accessed by the user, how easy is the method to be understood by the user, and how difficult is the maintenance effort of the method. Knowing that continuous application development tend to make changes not only to UI component but also to app flow and business process.',
      '> “Onboarding is **not about just one moment,** it’s a **journey** that **establishes** and **maintains trust** with your **audience**.”',
      '> “A great onboarding experience will **help your users** use your product to **build habits** that rely on its features as an **important part of their lives**.” — Bree Chapin (toptal.com)',
    ].join('\n\n'),
    date: '2022-06-01',
    readTime: '6 min read',
    tags: ['Onboarding UX', 'User Interface', 'User Research'],
    category: 'Product & UX',
    featuredImage: '/assets/blog/when-user-product-meets.jpg',
    photoCredit: 'Budka Damdinsuren on Unsplash',
    photoCreditUrl: 'https://unsplash.com/@buudkaanaa',
    sourceUrl: 'https://medium.com/@muhammadfandu/when-user-product-meets-d3a80feb2fd4',
    visualAccent: 'teal',
    published: true,
    featured: true,
  },
  {
    id: 'human-is-the-main-instrument-of-innovation',
    slug: 'human-is-the-main-instrument-of-innovation',
    title: 'Human is the Main Instrument of Innovation',
    excerpt:
      'As automation takes over repetitive work, humanity’s defining responsibility is to learn, imagine, experiment, and innovate in ways machines never can.',
    content: [
      'Looking at the latest trends in the topics of Information Technology, Industries, and Computation in the current decade, the more we realize our future will be clouded by computers, robots, automation doing almost even all humans currently work on today. When humans in one part of the world do their repetitive works, again and again, others develop robots and systems that will one day replace them in doing such work, with unparalleled efficiency.',
      'Then what those people can do? Those who can only do their repetitive work, waiting to be replaced by lifeless robots and systems which will obey every command given to them.',
      'At this point everyone should realize, humans have to improve themselves, never to be satisfied with their current condition. Learn new things, innovate, do things robots or even the most advanced system can never hope to achieve. Humans who don’t want to improve themselves, one day will be seen, shouting in front of government buildings, demanding those robots to be removed from their workplace, so they can once again do their repetitive work.',
      'Here, we have to think about it again. Does a human want to do things that a robot can already do? Have these humans been out of their minds and well-being? Humans who develop said robot hope one day human will no longer need to work, to make life easier, easing our burden and workload. But when those robots and systems have already taken over, humans want to return to their work as well, bound by their old ideal to fulfill their own needs by themselves.',
      'We can look at this situation from many perspectives. One can say, those robots kill the source of income from people. Others will say, robots will take over their roles in doing such work, so the human can focus on more meaningful things that robots cannot do. What are that things? The most important is **to Innovate**. Others will also say, humanity’s main job is to innovate, imagine, explore the unknown, experiment with new possibilities. It will be such a waste of resources to let humans return to their repetitive works while the robots can replace them for that.',
      'History keep records of when horses become the main way for human to travel, and cars only have been recently introduced to society. The majority of people will think about how troublesome it is to use such cars. But from time to time, those said majorities replace their horses with cars. When it happened, professionals who depend on horses will be out of work. Horse breeder, horse sho…',
    ].join('\n\n'),
    date: '2022-01-26',
    readTime: '3 min read',
    tags: ['Innovation', 'Self-Improvement', 'Humanity'],
    category: 'Reflections',
    featuredImage: '/assets/blog/human-instrument-innovation.jpg',
    photoCredit: 'Kvalifik on Unsplash',
    photoCreditUrl: 'https://unsplash.com/@kvalifik',
    sourceUrl:
      'https://medium.com/@muhammadfandu/human-is-the-main-instrument-of-innovation-f4262f3db0cb',
    visualAccent: 'teal',
    published: true,
    featured: true,
  },
  {
    id: 'proactive-initiative',
    slug: 'proactive-initiative',
    title: 'Proactive & Initiative',
    excerpt:
      'True responsibility is response-ability—choosing how we act based on our core values and principles rather than letting surroundings dictate our mindset.',
    content: [
      'People around us had a big impact on our life. The human being as a social creature will not be able to fulfill every bit of its own life’s needs with its own efforts alone. This is where the word ‘interdependence’ means, where people depend on each other so together they may be able to fulfill their every need.',
      'But we can’t deny, when we interact with other people, also means we include their way of thinkings into our heads. What is the best course of action to take? How to best interact with other people? How to convey our means to others? How to do it perfectly so we all can achieve the best result which benefits those included. More often than not, we tend to sacrifice our ideal, our principles, so we can comply with other people’s principles. Slowly, we became driven by what happened around us. Letting our actions be what we react to what happened to ourselves.',
      'Controlling what happens in the mind, then projecting and realizing it as an actor is an inherent ability all of us humans possess. Reactive people, controlled by their feelings and happenings and the environment around them. But proactive people, controlled by value inside themselves, values and principles which he/she own choose and hold after long thoughtful thinking.',
      'Proactive is not just having initiative and taking action on that without a further push from another person. Proactive means, as a human, we have our own responsibility to our own life. Our attitude and everyday habits are the realization of many decisions we take in our heads. Not just a representation of what happened to us or to something around us.',
      'Responsibility, we can assume it to be ‘response-ability’, the ability to give a response. The ability to choose the right way to respond according to our ideals and values. Those who are proactive, realize this. They do not tend to blame the situation, or how the atmosphere condition to determine what will they do. Their actions, pure by what they thought worthy of doing, were a sober decision they took. They check their values and principles, then mirror those values they hold dear as their actions. Not just from mere happening around them.',
      'Perhaps it is by nature, human is proactive creature. We are compelled to explore the world around us, and to satisfy our interest we try, experiment, and do other things, just like how our ancestors were since the beginning of human history. But what happens nowadays, most people only respond to the happenings and situations around them. Thus, slowly, we let the outside world control our actions.',
      'When it happens, humans become reactive. Taking action only by happenings around them. Affected by their surroundings, when the weather is not good, their mood and attitude become not good as well. When everyday work becomes a burden in the mind, their attitude goes south which also impacts negatively to other people around.',
      '> “Most of the time, letting our mind dwell in confusion and regrets that pain us emotionally, hurts more than the actual cause of the regret itself.”',
      'We need certain things happening to us, as an external factor that drives us to action. And sadly, most of the time, disaster and accident make our search for the deeper meaning more than good things happening. By experiencing a disaster, we realize what really is in our control, what we should be able to do, what we have the authority of.',
      'Then when we feel like lazying around, it is purely our own conscious decision, our own choice. Are we affected by our surroundings to become slothful? Or we hold on to the value in our heart and tell ourselves ‘I have great dreams to achieve, and it is impossible to achieve it through laziness’. This decision totally happens in our heads. Now it depends only on whether we realize this or not, and take action of this or not.',
      'I long realize, the importance to hold on to values and principles. Even when things surrounding us go south and force us to abandon those values. As adult humans we should be able to find out which are best for our own self, for the environment around us, in this time and in times to come, fully realizing consciously and acting with the utmost consideration. Not simply following what happens around us, not simply following other people’s actions blindly.',
      'This can prove to be tremendously challenging, considering how much sorrow and pain we receive from all around us or other people did to us. We believe that every sorrow and misfortune have their own blessing in disguise behind them, even perhaps to understand it we need months or even years. But it all returns to ourselves, to our own emotional consciousness on how we react and initiate to every sorrow and experience we receive.',
      '> “What I have now, is the result of what I did”',
    ].join('\n\n'),
    date: '2022-01-04',
    readTime: '5 min read',
    tags: ['Attitude', 'Self-Improvement', 'Mindset'],
    category: 'Reflections',
    featuredImage: '/assets/blog/proactive-initiative.jpg',
    photoCredit: 'Anthony Tori on Unsplash',
    photoCreditUrl: 'https://unsplash.com/@anthonytori',
    sourceUrl: 'https://medium.com/@muhammadfandu/proactive-initiative-210a7300abfc',
    visualAccent: 'slate',
    published: true,
    featured: false,
  },
  {
    id: 'overcoming-reading-obstacles',
    slug: 'overcoming-reading-obstacles',
    title: 'Overcoming Reading Obstacles',
    excerpt:
      'Practical ideas on igniting a reading habit, avoiding unproductive reading traps, and leveraging spare minutes, e-readers, and audiobooks.',
    content: [
      'By definition, reading is an activity to understand what is written as a text on a certain medium. From study.com, reading is defined as a “quintessential skill that over time will make it easy to remember, relay and be knowledgeable about world events, information and increasing vocabulary”.',
      '> “The more I read, the more I acquire, the more certain I am that I know nothing.” — Voltaire',
      'From the writer’s perspective, from the home country of Indonesia which is a nation with one of the highest populations in the world, reading is an activity that the government and various non-government organizations in the country strive to improve. The Indonesian population in general, according to research conducted by Central Connecticut State University in March 2016, placed 60th from 61 countries in terms of public interest in reading.',
      'This result comes from various metrics and I can give my own supporting opinion for this result. We know that smartphones can be a great distraction, from their relentless notifications, pop-ups, and so on. It is also common for young children to play games on their smartphones, which inhibit their time for other things, especially reading books. Also considering smartphone best feature is its pocketability, you can bring it anywhere, not like books which most of the time, bigger, bulkier, and thus more difficult to bring.',
      'More reasons to support this result come from various blogs and articles. One particular from one of the leading universities in Indonesia stated that the low reading interest of Indonesian people is assumed by their low willingness to read. Another article published from the Indonesia National Library website stated it is not the Indonesian people who do not want to read but rather due to lack of access that makes the book a rare item. This reason inhibits Indonesian public interest in reading, especially in remote parts of Indonesia.',
      'Going from this particularly ‘not good’ environment of reading culture, I come up with opinions regarding the causes and how to solve some of them.',
      'Most people anywhere around the world should know the benefits of reading. So everyone can utilize this skill and reap its benefit. Reading is an activity and also a habit, which its benefit most of the time could not be felt by just one or two sessions of reading. Unlike riding a bicycle or playing other sports, which we can feel out of breath, exhausted, and sweating after doing said sport.',
      '## How to begin',
      'One reason people do not like to read books is because of personal experience. Their first time of reading books do not touch their soul. Their first book was a book that doesn’t align with their passion or favorite subject. So they regard books as general as boring because of their first book.',
      'So what we need to do first is to find that one book which we like, we love. The book touches our soul and ignites our passion for reading. Books we love are dependent on our character, and once we find that one book, this book will lead to more similar books related to our passion and favorite topics.',
      'Starts from topics you like, or if you are confused, try with what movie genre you love, then proceed to find books with a similar genre to that movie.',
      '## Why did people read?',
      'People read to entertain themselves, to get information, to understand an idea or concept. Books written by people experienced in that topic, from many of their experiences in life, condense it to a book so that people can read, understand and learn from it.',
      '## Common obstacles?',
      '- Boring\n- Environment\n- Facility\n- Distraction\n- Not really efficient reading physical books',
      'Most people nowadays fear productive competition, like we have to use our time as productive as possible, or else fall behind everyone else, and feel a sense of guilt in our heart when we use our time unproductively. And books oftentimes become the runaway tactics in how to use that time productively. Yet, not every reading is productive, here is some way how our reading may be unproductive:',
      '- Reading without purpose\n- Reading passively\n- Reading to memorize\n- Assuming we understand\n- Doing all the reading at once\n- Too many highlighting',
      '## How to get the most of our reading time?',
      'Make a habit of your reading. Block a specified part and amount of time you can allocate yourself. It can be among the first thing in the morning to do, while the mind is still fresh and easy to absorb knowledge from books. Another option is before going to bed, while relaxing and preparing the body to rest, the book can be a good choice and also a good distraction from our smartphone before bed.',
      '## What to do when no time is available at all?',
      'Allocating a part of time exclusive for reading may be a difficult task for some of us, yet if we pay more attention, there are lots of minutes gap between or activities. Perhaps short, two to ten minutes of spare time always available here and there. How could I be sure about that, somehow we always have time to check our smartphone for notifications and all, yet we are difficult to use that short time to read. Is there a solution for this?',
      'Well basically if we can check our phone in those time spare, we could also read the digital version of books on our phone. But that also comes with another obstacle. There notification pop-up coming here and there, and also the issue of eye strain. Is there a solution for this?',
      'There are devices specially made for reading digital books with concern for eye health, simply called e-reader. There are many brands for these devices, a most popular one is the Amazon Kindle, but officially it can only access books bought from Amazon. Another option may be Onyx Boox, which have many version varying in size and features. Onyx Boox uses the android platform so they can access pdf files also books from other sources like google play books, kindle, or anything else as long as it is available for android.',
      'These e-readers are available from the small 6-inch screen with a thin tablet/smartphone-like form-factor, so it should be a viable solution to bring anywhere and pull out in the nick of time. They also come with e-ink screen technology which feels like a regular paper to the eye, free of eye strain.',
      '## Another option is to listen to audiobooks.',
      'What is an audiobook? Simply speaking, it is a recording of a book or other work being read out loud, by a machine or person, currently, a person who read audiobook still have the upper hand. Various websites offer a free or paid version of many famous books read by the varying option of the reader. Some are also available on youtube, and there is also the option to read at 2x or 0.5x speed. Most people who listen to the audiobooks often listen to it while commuting to work, doing house chores, or even to accompany the while reading the real book to help them focus.',
      'That’s it, I sincerely hope from this humble article we can all find our own passion in reading, share and spread in to people around us, and reap the benefits together.',
      '> “Books are needed to create superior, intelligent, educated human resources needed to build a strong nation in the future. ‘Books cannot be replaced by anything’.” — Perpusnas.go.id',
    ].join('\n\n'),
    date: '2021-12-13',
    readTime: '6 min read',
    tags: ['Reading', 'Habits', 'Learning'],
    category: 'Productivity & Habits',
    featuredImage: '/assets/blog/overcoming-reading-obstacles.jpg',
    photoCredit: 'Radu Marcusu on Unsplash',
    photoCreditUrl: 'https://unsplash.com/@radu_marcusu',
    sourceUrl: 'https://medium.com/@muhammadfandu/overcoming-reading-obstacles-d1b3f771f912',
    visualAccent: 'amber',
    published: true,
    featured: false,
  },
  {
    id: 'graduating-from-a-past-by-an-infj',
    slug: 'graduating-from-a-past-by-an-infj',
    title: 'Graduating from a Past by an INFJ',
    excerpt:
      'The past is what defines our current self. Each step, decision, action, or inaction shapes our character—and learning to accept it is how we finally move forward.',
    content: [
      'The past is what defines our current self. Each step, each decision, each action or inaction we take in the past is what shapes our current character. To live without regrets is to live to the fullest. So that when we look back to our past, we can smile at it, and wave our hand to it like saying farewell to an old friend, who has accompanied us on a long journey. So that when we look back at our past, and then we look at our current self, we feel a sense of accomplishment, of satisfaction that however good or bad our past is, it is still our past and it is what shapes our current character.',
      '> “The past explains how I got here, but the future is up to me.” — Janice Dickinson',
      '## What does it mean to graduate from the past?',
      'Graduating from the past can mean many things. One of them is leaving behind those pasts as something from the past. Which we cannot change any way we try. We can say that it is something absolute, what had happened in the past, how you speak with that person, how you tell a story to your colleague, how you close the deal with your client, what course did you take in university, what place did you went to spend your free time, etc.',
      'Those things are absolute, we can’t change them anyway anyhow we try. What we can change, however, is how we see those things. When we reach a point where we look back to our past, we reach a point where our mind has become more mature than before. We see the world, the current world with our current perspective, forged from all the experiences we got in the past.',
      'How we see our past today, and how we see our past tomorrow can be a different thing, because we can see it from a different point of view, from a different perspective, from a different way of thinking. Once in a time we felt that that one decision we took last year was a mistake, the other time, we realize it was a blessing. Things can mean a lot different, simply by changing how we look at it.',
      'Realizing we cannot change the past, lead us to the meaning that we have to accept our past. Do we have the option to reject it in the first place? I don’t think so. Since it cannot be changed how could we reject it? What do we expect from rejecting the past? Hoping it will get better? No, it is not even possible in the first place.',
      'So the remaining option is to accept the past. Accept the past, by accepting however good or bad it is, it’s the past that takes us to where we are now. Every decision which we felt was a mistake, teach us the most. It helps us to grow our character, to never repeat the same mistake, to be more careful in the future should a similar circumstance arrives. Accept that even the worst decision, teach us something, and lead us to our current wiser self.',
      '## For those feeling who lingers…',
      'It is extremely difficult to fully erase the regrets we felt from the decision we deemed as a mistake in the past. Suppressing it is one thing, but it only adds to more mental burden INFJs already carry every moment. One way to ease those regrets came in many forms. I wrote this as a way to channel those regrets.',
      'Regrets are completely normal things to feel. It teaches us which is we feel like a possibly better outcome or result we could achieve should we act differently, choose differently. The deeper the regrets, the deeper the lesson learned, the more it shapes the character, and sometime in the future should similar circumstances happen, we are prepared more than last time.',
      'This way we feel easier to accept that past and accept it as a building block of our current character which will face what the world will throw on our way.',
      'My message for those who are on their way to graduation, value every moment of your life. Don’t ever live with regret, don’t ever neglect to do something, which this simple inaction will cause you to regret your decision in the future.',
      '## Final Note',
      'Lastly, accepting the past may be a daunting task. It is okay to feel overwhelmed by it, it is okay to accept it bit by bit. Should you have the perseverance to journey through all your past decision, the more you will learn, and the wiser you will become. The more prepared you are to tackle the world. Keep believing, that everything happens for a reason, every bit of coincidence, is the beauty of God’s work, to teach us from the simplest thing. And even when from such a simple thing we can learn a lot, imagine what we can learn from much larger things. When we can’t event learn from small happenings, how can we even be trusted by God to learn from bigger circumstances in life?',
    ].join('\n\n'),
    date: '2021-12-09',
    readTime: '4 min read',
    tags: ['Accepting Yourself', 'INFJ', 'Self-Improvement'],
    category: 'Reflections',
    featuredImage: '/assets/blog/graduating-from-a-past.png',
    photoCredit: 'Denys Nevozhai',
    photoCreditUrl: 'https://unsplash.com/@dnevozhai',
    sourceUrl:
      'https://medium.com/@muhammadfandu/graduating-from-a-past-by-an-infj-3785dfcba76e',
    visualAccent: 'slate',
    published: true,
    featured: false,
  },
];

export function getPublishedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.published);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts
    .filter((post) => post.published && post.featured)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((post) => post.published && post.category === category);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export interface BlogSummary {
  total: number;
  byCategory: Record<string, number>;
  byTag: Record<string, number>;
  recent: BlogPost[];
}

export function getBlogSummary(): BlogSummary {
  const published = getPublishedPosts();
  const tags: Record<string, number> = {};

  const byCategory = published.reduce((acc: Record<string, number>, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});

  published.forEach((post) => {
    post.tags.forEach((tag) => {
      tags[tag] = (tags[tag] || 0) + 1;
    });
  });

  return {
    total: published.length,
    byCategory,
    byTag: tags,
    recent: published.slice(0, 5),
  };
}
