import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      home: "Home",
      episodes: "Episodes",
      host: "Host",
      subscribe: "Subscribe",
    },
    hero: {
      newEpisode: "New Episode Out Now",
      titlePrefix: "Unlocking the Mind with",
      titleName: "Dereje Tamire",
      subtitle: "Welcome to the Duka Christian Podcast, where we explore the depths of faith, spirituality, and personal growth through meaningful conversations and insightful teachings. Join us on this transformative journey as we dive into the Word of God, explore theological concepts, and discuss practical ways to apply biblical principles in our daily lives.",
      listenBtn: "Listen to Latest",
      exploreBtn: "Explore Topics",
      statSubs: "Subscribers",
      statConversations: "Inspiring Conversations",
      statInsights: "Expert Insights",
    },
    episodesGrid: {
      latestTitle: "Latest",
      latestSubtitle: "Episodes",
      viewAll: "View All",
    },
    host: {
      badge: "About the Host",
      namePrefix: "Dereje",
      nameSuffix: "Tamire",
      bio1: "Evasu Staff Gospel preacher , Dereje Tamire dives deep into the intricate workings of the human mind. His work on the Duka Podcast aims to cover about christian values like marrage, relationships.",
      bio2: "he believes in the power of conversation to heal and to break down the walls of misunderstanding.",
      feature1: "Expert Insights",
      feature2: "Compassionate Care",
      feature3: "Authentic Voice",
    },
    subscribe: {
      titlePrefix: "Join the",
      titleSuffix: "Community",
      desc: "Subscribe to the Duka Podcast so you never miss where we explore the depths of faith, spirituality, and personal growth through meaningful conversations and insightful teachings.",
      listenOn: "Listen on",
      followOn: "Follow on",
      joinOn: "Join on",
    },
    footer: {
      desc: "Join us on this transformative journey as we dive into the Word of God, explore theological concepts, and discuss practical ways to apply biblical principles in our daily lives.",
      links: "Links",
      connect: "Connect",
      rights: "Duka Podcast. All rights reserved.",
    },
    pageEpisodes: {
      title: "All Episodes",
      subtitle: "Dive into deep conversations about mind, body, and spirit.",
    }
  },
  am: {
    nav: {
      home: "መነሻ",
      episodes: "ክፍሎች",
      host: "አስተናጋጅ",
      subscribe: "ሰብስክራይብ",
    },
    hero: {
      newEpisode: "አዲስ ክፍል ወጥቷል",
      titlePrefix: "አእምሮን መክፈት ከ",
      titleName: " ከደረጀ ታምሬ ጋር",
      subtitle: "የዱካ ፖድካስትን ይቀላቀሉ፤ ስለ ስነ-ልቦና፣ እንደ ስኪዞፈሪንያ፣ ባይፖላር፣ ኦቲዝም እና ዘመናዊ ደህንነትን የተመለከቱ ጥልቅ ውይይቶችን ያግኙ።",
      listenBtn: "አዲሱን ክፍል ያዳምጡ",
      exploreBtn: "ርዕሶችን ያስሱ",
      statSubs: "ተከታዮች",
      statConversations: "አነቃቂ ውይይቶች",
      statInsights: "የባለሙያ እይታዎች",
    },
    episodesGrid: {
      latestTitle: "አዳዲስ",
      latestSubtitle: "ክፍሎች",
      viewAll: "ሁሉንም ይመልከቱ",
    },
    host: {
      badge: "ስለ አስተናጋጇ",
      namePrefix: "ደረጀ",
      nameSuffix: "ታምሬ",
      bio1: "የኢቫሱ (Evasu) ሰራተኛና የወንጌል ሰባኪ የሆነው ደረጄ ታምሬ፤ ስለ ሰው ልጅ አዕምሮ ውስብስብ አሠራር በጥልቀት ይተነትናል። በዱካ (Duka) ፖድካስት ላይ የሚሠራው ሥራው እንደ ትዳር እና ግንኙነት ያሉ ክርስቲያናዊ እሴቶችን ለመዳሰስ ያለመ ነው።",
      bio2: "ውይይት የመፈወስ እና አለመግባባቶችን የማስወገድ ኃይል እንዳለው በፅኑ ያምናል።",
      feature1: "የባለሙያ እይታዎች",
      feature2: "ርህሩህ እንክብካቤ",
      feature3: "እውነተኛ ድምጽ",
    },
    subscribe: {
      titlePrefix: "ማህበረሰባችንን",
      titleSuffix: "ይቀላቀሉ",
      desc: "ወደ አእምሮ ጥልቀት የምናደርገውን ጉዞ እንዳያመልጥዎ የዱካ ፖድካስትን ሰብስክራይብ ያድርጉ። በሁሉም መድረኮች ላይ ይከታተሉን!",
      listenOn: "በ",
      followOn: "በ",
      joinOn: "በ",
    },
    footer: {
      desc: "በመጽሐፍ ቅዱስ ቃል ውስጥ ጠልቀን ስንገባ፣ የሥነ-መለኮት ፅንሰ-ሀሳቦችን ስንመረምር እና የመጽሐፍ ቅዱስ መርሆችን በዕለት ተዕለት ሕይወታችን ውስጥ ተግባራዊ የምናደርግበትን ተግባራዊ መንገዶች ስንወያይ በዚህ የለውጥ ጉዞ ላይ አብረውን ይሁኑ።",
      links: "ማገናኛዎች",
      connect: "ይገናኙን",
      rights: "ዱካ ፖድካስት:: መብቱ በህግ የተጠበቀ ነው።",
    },
    pageEpisodes: {
      title: "ሁሉም ክፍሎች",
      subtitle: "ስለ አእምሮ፣ አካል እና መንፈስ ወደሚደረጉ ጥልቅ ውይይቶች ይግቡ።",
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'am' : 'en'));
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
