
import { Component, signal, OnInit, effect, computed } from '@angular/core';
import { RouterOutlet, provideRouter, withHashLocation } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { routes } from './app.routes';
import { CommonModule } from '@angular/common';

// Define interfaces for data structures
export interface Post {
  id: string;
  title: string;
  slug: string;
  category: 'Politics' | 'Culture' | 'History' | 'Opinion'; // Removed Destinations
  tags: string[];
  imageUrl: string;
  excerpt: string;
  content: string; // Full HTML content
  author: string;
  date: string; // YYYY-MM-DD
  status: 'published' | 'draft';
  videoUrl?: string; // Optional embedded video
  language: 'English' | 'Tigrigna'; // Added language property
}

export interface Video {
  id: string;
  title: string;
  platform: string; // e.g., 'YouTube', 'Vimeo'
  url: string;
  category: 'Politics' | 'Culture' | 'History' | 'Opinion'; // Removed Destinations
  description: string; // Added description field
  thumbnailUrl: string;
  language: 'English' | 'Tigrigna'; // Added language property
  captionsUrl?: string; // Added captions URL (WebVTT)
}

export interface Destination {
  id: string;
  name: string;
  region: string; // e.g., 'Horn of Africa'
  description: string;
  imageUrl: string;
  relatedLinks: { text: string; url: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface CountryPodcast {
  id: string;
  country: string;
  title: string;
  topic: 'Politics' | 'Culture' | 'History';
  thumbnailUrl: string;
  youtubeUrl: string;
}

export interface SiteSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  headingFont: string;
  bodyFont: string;
  siteLogoUrl: string;
  layoutOption: 'boxed' | 'full-width';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, CommonModule],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  title = 'Biki Production';

  // Signals for global data (simulating a simple CMS)
  posts = signal<Post[]>([]);
  videos = signal<Video[]>([]);
  destinations = signal<Destination[]>([]);
  teamMembers = signal<TeamMember[]>([]);
  regionalPodcasts = signal<CountryPodcast[]>([]); // New signal for podcasts
  
  // Global Search State
  searchQuery = signal('');
  
  // Global Video Category Filter
  videoCategoryFilter = signal<'All' | 'Politics' | 'Culture' | 'History' | 'Opinion'>('All');

  // Filtered Videos based on Search Query and Category
  filteredVideos = computed(() => {
    const query = this.searchQuery().toLowerCase();
    const category = this.videoCategoryFilter();

    return this.videos().filter(video => {
      const matchesQuery = video.title.toLowerCase().includes(query) ||
        video.description.toLowerCase().includes(query) ||
        video.category.toLowerCase().includes(query) ||
        video.platform.toLowerCase().includes(query) ||
        video.language.toLowerCase().includes(query);

      const matchesCategory = category === 'All' || video.category === category;

      return matchesQuery && matchesCategory;
    });
  });

  siteSettings = signal<SiteSettings>({
    primaryColor: '#3b82f6',
    secondaryColor: '#10b981',
    accentColor: '#f59e0b',
    headingFont: 'Montserrat',
    bodyFont: 'Open Sans',
    siteLogoUrl: 'assets/logo.png', // Updated to use local logo asset
    layoutOption: 'full-width',
  });

  constructor() {
    // Effect to apply site settings to CSS variables
    effect(() => {
      const settings = this.siteSettings();
      document.documentElement.style.setProperty('--primary-color', settings.primaryColor);
      document.documentElement.style.setProperty('--secondary-color', settings.secondaryColor);
      document.documentElement.style.setProperty('--accent-color', settings.accentColor);
      document.documentElement.style.setProperty('--heading-font', `'${settings.headingFont}', sans-serif`);
      document.documentElement.style.setProperty('--body-font', `'${settings.bodyFont}', sans-serif`);
    });
  }

  ngOnInit(): void {
    this.loadMockData();
  }

  loadMockData(): void {
    this.regionalPodcasts.set([
      {
        id: 'pod-eri',
        country: 'Eritrea',
        title: 'Red Sea Geopolitics & Asmara Art Deco',
        topic: 'History',
        thumbnailUrl: 'https://picsum.photos/600/400?random=eritrea',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-eth',
        country: 'Ethiopia',
        title: 'The Grand Dam & Ancient Empires',
        topic: 'Politics',
        thumbnailUrl: 'https://picsum.photos/600/400?random=ethiopia',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-som',
        country: 'Somalia',
        title: 'Oral Traditions & State Building',
        topic: 'Culture',
        thumbnailUrl: 'https://picsum.photos/600/400?random=somalia',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-dji',
        country: 'Djibouti',
        title: 'Strategic Ports & Cultural Crossroads',
        topic: 'Politics',
        thumbnailUrl: 'https://picsum.photos/600/400?random=djibouti',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-sud',
        country: 'Sudan',
        title: 'Kingdoms of Kush & Modern Transition',
        topic: 'History',
        thumbnailUrl: 'https://picsum.photos/600/400?random=sudan',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-ken',
        country: 'Kenya',
        title: 'Savannah Politics & Tech Innovation',
        topic: 'Politics',
        thumbnailUrl: 'https://picsum.photos/600/400?random=kenya',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      },
      {
        id: 'pod-egy',
        country: 'Egypt',
        title: 'Pharaohs to Modern Presidency',
        topic: 'History',
        thumbnailUrl: 'https://picsum.photos/600/400?random=egypt',
        youtubeUrl: 'http://www.youtube.com/@bikiproduction83'
      }
    ]);

    this.posts.set([
      {
        id: 'post-1',
        title: 'The Future of Pan-Africanism in Horn Africa',
        slug: 'future-pan-africanism-east-africa',
        category: 'Politics',
        tags: ['politics', 'africa', 'unity'],
        imageUrl: 'https://picsum.photos/400/250?random=10',
        excerpt: 'Explore the evolving dynamics of pan-Africanism and its impact on regional integration and political stability across Horn African nations...',
        content: `
          <p>Pan-Africanism, a philosophical and political movement aiming to unify and uplift people of African descent, continues to be a significant force in Horn African politics. From the early days of independence movements to contemporary efforts at regional economic integration, the ideals of pan-Africanism have shaped policies and societal aspirations.</p>
          <h2>Historical Context</h2>
          <p>The post-colonial era saw leaders like Julius Nyerere of Tanzania championing pan-African ideals, advocating for socialist policies and self-reliance. His vision of Ujamaa (familyhood) sought to foster communal living and economic independence, reflecting a distinct Horn African approach to pan-Africanism.</p>
          <img src="https://picsum.photos/600/400?random=11" alt="Horn African leaders meeting" class="my-4 rounded-lg shadow-md">
          <p>However, the path has not been without challenges. Internal conflicts, varying political ideologies, and external influences have often tested the resolve for continental unity. Today, regional blocs like the East African Community (EAC) stand as practical manifestations of these ideals, striving for economic and political federation.</p>
          <h2>Modern Challenges and Opportunities</h2>
          <p>Contemporary pan-Africanism in Horn Africa faces new hurdles, including rapid globalization, technological disruption, and environmental challenges. Yet, it also presents immense opportunities. The youth demographic, burgeoning tech hubs, and rich cultural heritage offer fertile ground for a renewed pan-African spirit.</p>
          <blockquote>"The unity of Africa is not a dream; it is a necessity." - Julius Nyerere</blockquote>
          <p>Digital platforms and social media play a crucial role in fostering cross-border dialogue and solidarity among Horn Africans. This digital pan-Africanism helps in sharing narratives, promoting cultural exchange, and mobilizing collective action on issues ranging from governance to climate change.</p>
          <h3>Conclusion</h3>
          <p>As Horn Africa navigates the complexities of the 21st century, the principles of pan-Africanism remain relevant. By embracing its historical legacy and adapting to modern realities, the region can forge a path towards greater unity, prosperity, and self-determination.</p>
          <div class="my-6">
            <iframe width="100%" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="rounded-lg shadow-md"></iframe>
            <p class="text-sm text-gray-500 mt-2">Example of embedded video (replace with relevant content).</p>
          </div>
        `,
        author: 'Aisha Hassan',
        date: '2024-07-20',
        status: 'published',
        language: 'English',
      },
      {
        id: 'post-2',
        title: 'Unearthing Ancient Civilizations: A Journey Through Axum',
        slug: 'ancient-civilizations-axum',
        category: 'History',
        tags: ['history', 'ethiopia', 'axum', 'archaeology'],
        imageUrl: 'https://picsum.photos/400/250?random=12',
        excerpt: 'Dive into the glorious past of the Kingdom of Axum, an ancient trading empire that shaped the history and culture of the Horn of Africa...',
        content: `<p>Axum, located in modern-day Ethiopia, was a powerful ancient kingdom and trading power that flourished from the 1st to the 7th century AD. It was a major player on the ancient world stage, controlling a vast network of trade routes that stretched from the Roman Empire to India.</p>
          <p>The city of Axum is renowned for its towering obelisks, monolithic stelae that served as markers for royal tombs and symbolize the empire's wealth and power. The largest of these, the Great Stele, stands over 24 meters tall and is a UNESCO World Heritage site.</p>
          <img src="https://picsum.photos/600/400?random=13" alt="Axum obelisk" class="my-4 rounded-lg shadow-md">
          <p>Axum was also one of the first empires in the world to officially adopt Christianity, doing so in the 4th century under King Ezana. This conversion had a profound and lasting impact on the culture and identity of Ethiopia, which remains predominantly Christian to this day.</p>
          <p>Archaeological excavations continue to reveal new insights into Axumite society, including sophisticated architecture, advanced metallurgy, and a unique writing system known as Ge'ez. The legacy of Axum continues to fascinate historians and visitors alike, offering a glimpse into a bygone era of African grandeur.</p>`,
        author: 'Dr. Kwame Nkrumah',
        date: '2024-07-15',
        status: 'published',
        language: 'English',
      },
      {
        id: 'post-3',
        title: 'The Rhythms of Zanzibar: A Cultural Mosaic',
        slug: 'rhythms-zanzibar-cultural-mosaic',
        category: 'Culture',
        tags: ['culture', 'tanzania', 'zanzibar', 'music', 'spice'],
        imageUrl: 'https://picsum.photos/400/250?random=14',
        excerpt: 'Experience the vibrant cultural fusion of Zanzibar, where African, Arab, and Indian influences blend into a unique tapestry of music, cuisine, and traditions...',
        content: `<p>Zanzibar, the enchanting archipelago off the coast of Tanzania, is a melting pot of cultures. Its history as a major trading hub on the Indian Ocean spice route has left an indelible mark, creating a vibrant cultural mosaic unlike anywhere else.</p>
          <p>Stone Town, the historic heart of Zanzibar City, is a UNESCO World Heritage site with narrow alleys, bustling bazaars, and intricately carved wooden doors. It's a living museum, where every corner tells a story of sultans, explorers, and merchants.</p>
          <img src="https://picsum.photos/600/400?random=15" alt="Stone Town Zanzibar" class="my-4 rounded-lg shadow-md">
          <p>The island's music, particularly Taarab, is a testament to this cultural blend. With its origins in Egyptian and Arab classical music, Taarab is performed with Swahili lyrics and often accompanied by instruments like the qanun, oud, and violin, creating soulful melodies that echo through the night.</p>
          <p>Beyond music, Zanzibar is famous for its spices. A spice tour reveals the island's rich agricultural heritage, with plantations yielding cloves, nutmeg, cinnamon, and vanilla. These spices not only form the backbone of local cuisine but also contribute to the island's intoxicating aromas.</p>
          <p>From the rhythmic beats of traditional Ngoma dances to the fragrant streets filled with aromatic spices, Zanzibar offers an immersive cultural experience that engages all the senses. It's a place where history, tradition, and modernity coalesce into a truly unique Horn African gem.</p>`,
        author: 'Fatima Ali',
        date: '2024-07-01',
        status: 'published',
        language: 'English',
      },
      {
        id: 'post-4',
        title: 'Uganda\'s Untamed Beauty: The Pearl of Africa',
        slug: 'ugandas-untamed-beauty',
        category: 'History', // Changed from Destinations to History as requested
        tags: ['uganda', 'history', 'wildlife', 'safari'],
        imageUrl: 'https://picsum.photos/400/250?random=16',
        excerpt: 'Discover the diverse landscapes and incredible wildlife of Uganda, from the mighty Nile River to the lush Impenetrable Forest, home to mountain gorillas...',
        content: `<p>Uganda, often dubbed the "Pearl of Africa" by Winston Churchill, lives up to its name with unparalleled natural beauty and biodiversity. This Horn African nation boasts a stunning array of landscapes, from the snow-capped Rwenzori Mountains to the vast savannahs and dense rainforests.</p>
          <p>One of Uganda's most iconic attractions is Bwindi Impenetrable National Park, a UNESCO World Heritage site and home to roughly half of the world's remaining mountain gorillas. Trekking through the misty forests to encounter these magnificent creatures in their natural habitat is an unforgettable experience.</p>
          <img src="https://picsum.photos/600/400?random=17" alt="Uganda mountain gorillas" class="my-4 rounded-lg shadow-md">
          <p>The country is also the source of the Nile River, with Murchison Falls National Park offering dramatic views as the river funnels through a narrow gorge before plunging 43 meters. The park is teeming with wildlife, including elephants, lions, buffaloes, and a rich variety of birdlife.</p>
          <p>Beyond the wildlife, Uganda's vibrant culture and warm hospitality make it a truly special destination. Visitors can explore bustling markets, enjoy traditional dances, and interact with local communities, gaining a deeper understanding of the country's rich heritage.</p>`,
        author: 'David Okello',
        date: '2024-06-28',
        status: 'published',
        language: 'English',
      },
      // Tigrigna Posts
      {
        id: 'tigrigna-post-1',
        title: 'ፖለቲካዊ ምዕባለታት ኣብ ቀርኒ ኣፍሪቃ',
        slug: 'tigrigna-political-developments-horn-africa',
        category: 'Politics',
        tags: ['politics', 'eritrea', 'ethiopia', 'horn-africa', 'ትግርኛ'],
        imageUrl: 'https://picsum.photos/400/250?random=tigrigna1',
        excerpt: 'ኣብ ቀርኒ ኣፍሪቃ ዝካየዱ ዘለዉ ፖለቲካዊ ምዕባለታት፡ ጽልዋኦምን መጻኢ መንገዶምን ንምርኣይ...',
        content: `<p>ኣብ ቀርኒ ኣፍሪቃ ዝካየዱ ዘለዉ ፖለቲካዊ ምዕባለታት፡ ንህዝቢታት እቲ ዞባን ንዓለምለኻዊ ማሕበረሰብን ብሓፈሻ ዝምልከቱ እዮም። ካብ ናጽነት ሃገራት ጀሚሩ ክሳብ ሎሚ፡ እቲ ዞባ ብዙሕ ብድሆታትን ዕድላትን የጋጥሞ ኣሎ።</p>
          <h2>ታሪኻዊ ኣመጻጽኣ</h2>
          <p>ኣብዚ ዞባ ዝርከባ ሃገራት፡ ከም ኤርትራን ኢትዮጵያን፡ ረዚን ታሪኽ ዘለወን እየን። ኣብ ታሪኽ እቲ ዞባ ብዙሓት ሃጸያዊ መንግስታትን ስልጣንን ክዋሰኣ ጸኒሔን እየን። እዚ ድማ ኣብ ባህሊ እቲ ህዝቢ ዓቢ ጽልዋ ገይሩ እዩ።</p>
          <img src="https://picsum.photos/600/400?random=tigrigna2" alt="Tigrigna historical monument" class="my-4 rounded-lg shadow-md">
          <p>ኣብ ቀርኒ ኣፍሪቃ ዘሎ ጂኦፖለቲካዊ ቦታ፡ ንዓለምለኻዊ ሓይልታት ዝምስጥን ዝማርኽን እዩ። እዚ ድማ ኣብ ዞባዊ ጉዳያት ጽልዋ ክገብር ይኽእል።</p>
          <h3>መደምደምታ</h3>
          <p>ናይ ቀርኒ ኣፍሪቃ መጻኢ፡ ኣብ ምትሕብባርን ሓባራዊ ዕቤትን ዝተመርኮሰ ክኸውን ኣለዎ።</p>
        `,
        author: 'ኣስመላሽ ሃይለ',
        date: '2024-07-25',
        status: 'published',
        language: 'Tigrigna',
      },
      {
        id: 'tigrigna-post-2',
        title: 'ባህላዊ ቅርስታት ኤርትራ: ሓጺር ምስላ',
        slug: 'tigrigna-eritrea-cultural-heritage',
        category: 'Culture',
        tags: ['culture', 'eritrea', 'tradition', 'ትግርኛ'],
        imageUrl: 'https://picsum.photos/400/250?random=tigrigna3',
        excerpt: 'ኤርትራ ብዙሕን ዝተፈላለየን ባህላዊ ቅርስታት ዘለዋ ሃገር እያ። ካብ ጥንታዊ ከተማታት ክሳብ ክዳውንትን ሙዚቃን...',
        content: `<p>ኤርትራ፡ ንኣሽሓት ዓመታት ዝዘውትር ታሪኽ ዘለዋ ሃገር ስለዝኾነት፡ ብዙሕን ዝተፈላለየን ባህላዊ ቅርስታት ዘለዋ እያ። እዚ ድማ ካብ ጥንታዊ ከተማታት፡ ልምድታት፡ ክዳውንቲ፡ ሙዚቃ፡ ምግቢ፡ ቅርጺን ስነ-ጥበብን ዝርከብ እዩ።</p>
          <h2>ኣስመራ፡ ከተማ ስነ-ጥበብ</h2>
          <p>ከተማ ኣስመራ፡ ብምኽንያት እታ ፍልይቲ ኢጣልያዊት ኣርኪቴክቸር ዝተሰነዐት ህንጻታት፡ ብዩኔስኮ ከም ወርልድ ሄሪቴጅ ሳይት ተመዝጊባ እያ። እዚኣ ከተማ፡ ንታሪኽን ባህልን ኤርትራ ብንጹር እተንጸባርቕ እያ።</p>
          <img src="https://picsum.photos/600/400?random=tigrigna4" alt="Asmara architecture" class="my-4 rounded-lg shadow-md">
          <p>ባህላዊ ጭፈራታት ኤርትራውያን፡ ከም ውራይን ጉያይን፡ ብብዙሕ ሕብርን ምንቕስቓስን ዝተሰነቑ እዮም። እዚ ድማ ሓድነትን ኣንድነትን ህዝቢ ኤርትራ የመልክት።</p>
          <p>ካብቲ ባህላዊ ምግባት ኤርትራ፡ ዝርዝር ዘይብሉ ዝተፈላለየ መግቢ ክጥቀስ ይኽእል። ከም ዝባይ፡ ሕምባሻ፡ ጸብሒ፡ ጓዕጓዕ፡ ወዘተ። እዚ ድማ ንጥዕናን ባህላዊ ዕቤትን ዓቢ ኣበርክቶ ኣለዎ።</p>
          <h3>መደምደምታ</h3>
          <p>ባህላዊ ቅርስታት ኤርትራ፡ ንወለዶታት ክሓልፍ ዝግባእ ዓቢ ሃብቲ እዩ።</p>
        `,
        author: 'ሃና ደበሳይ',
        date: '2024-07-18',
        status: 'published',
        language: 'Tigrigna',
      },
      {
        id: 'tigrigna-post-3',
        title: 'ታሪኽ ኣኽሱም፡ ጥንታዊት ስልጣነ',
        slug: 'tigrigna-axum-history',
        category: 'History',
        tags: ['history', 'axum', 'ethiopia', 'eritrea', 'ትግርኛ'],
        imageUrl: 'https://picsum.photos/400/250?random=tigrigna5',
        excerpt: 'ኣኽሱም ሓንቲ ካብተን ዓበይቲ ጥንታውያን ስልጣነታት ዓለም እያ። ታሪኽ ሓወልትታትን ንግስነትን...',
        content: `<p>ኣኽሱም፡ ኣብ ሰሜን ኢትዮጵያን ደቡብ ኤርትራን ዝነበረት ሓያል ንግስነት እያ። ካብ 1ይ ክፍለ ዘመን ጀሚራ ክሳብ 7ይ ክፍለ ዘመን ዓቢ ጽልዋ ነይርዋ።</p>
          <h2>ሓወልትታት ኣኽሱም</h2>
          <p>እቶም ነዊሕቲ ሓወልትታት (Obelisks) ናይቲ ዘመን ምህንድስናን ሃብትን ዘርእዩ እዮም።</p>
          <img src="https://picsum.photos/600/400?random=tigrigna6" alt="Axum Obelisk" class="my-4 rounded-lg shadow-md">
          <p>ንግስነት ኣኽሱም ምስ ሮማን ህንዲን ንግዳዊ ርክብ ነይርዎ።</p>`,
        author: 'ዶ/ር ተስፋይ',
        date: '2024-06-10',
        status: 'published',
        language: 'Tigrigna',
      },
    ]);

    const initialVideos: Video[] = [
      {
        id: 'vid-1',
        title: 'Documentary: The Great Rift Valley Journey',
        platform: 'Native', // Changed to Native for MP4 demo
        url: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4', // Use a real sample MP4 for custom player demo
        category: 'History', 
        description: 'An immersive visual journey through the stunning landscapes, geological wonders, and diverse indigenous cultures thriving along the Great Rift Valley.',
        thumbnailUrl: 'https://picsum.photos/300/180?random=video1',
        language: 'English',
        // Placeholder WebVTT - in a real scenario, this would be a link to a .vtt file
        captionsUrl: 'https://gist.githubusercontent.com/samdutton/ca37f3adaf4e23679957b8083e061177/raw/e19399fbccbc069a2af4266e5120ae6bad62699a/sample.vtt'
      },
      {
        id: 'vid-2',
        title: 'Current Affairs: Horn African Economic Summit Highlights',
        platform: 'YouTube',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video
        category: 'Politics',
        description: 'Detailed analysis and key takeaways from the recent Horn African Economic Summit, focusing on regional trade agreements and infrastructure investment.',
        thumbnailUrl: 'https://picsum.photos/300/180?random=video2',
        language: 'English',
      },
      {
        id: 'vid-3',
        title: 'Cultural Series: Ethiopian Coffee Ceremony Explained',
        platform: 'YouTube',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Replace with actual video
        category: 'Culture',
        description: 'A step-by-step cultural guide to the traditional Ethiopian coffee ceremony (Bunna), exploring its social significance and ritualistic preparation.',
        thumbnailUrl: 'https://picsum.photos/300/180?random=video3',
        language: 'English',
      },
      // Tigrigna Videos
      {
        id: 'tigrigna-vid-1',
        title: 'ቪድዮ: ታሪኽ ቀርኒ ኣፍሪቃ',
        platform: 'YouTube',
        url: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
        category: 'History',
        description: 'ሓጺር ታሪኻዊ ርእሰ-ሓሳባት ብዛዕባ ቀርኒ ኣፍሪቃን ምዕባለታትን። (A brief historical overview of the Horn of Africa and its developments.)',
        thumbnailUrl: 'https://picsum.photos/300/180?random=tigrignavideo1',
        language: 'Tigrigna',
      },
    ];

    // Ensure all videos have a thumbnail
    const validatedVideos = initialVideos.map(v => ({
      ...v,
      thumbnailUrl: v.thumbnailUrl ? v.thumbnailUrl : `https://picsum.photos/300/180?random=${v.id}`
    }));

    this.videos.set(validatedVideos);

    this.destinations.set([
      {
        id: 'des-1',
        name: 'Kenya',
        region: 'Horn of Africa',
        description: 'From vast savannas teeming with wildlife to pristine Indian Ocean beaches, Kenya offers an unforgettable African experience.',
        imageUrl: 'https://picsum.photos/600/400?random=dest1',
        relatedLinks: [
          { text: 'Maasai Mara Safari', url: '#/blog/maasai-mara-adventure' },
          { text: 'Nairobi City Guide', url: '#/blog/nairobi-explore' },
        ],
      },
      {
        id: 'des-2',
        name: 'Tanzania',
        region: 'Horn of Africa',
        description: 'Home to Africa\'s highest peak, Mount Kilimanjaro, and the iconic Serengeti National Park, Tanzania is a land of superlatives.',
        imageUrl: 'https://picsum.photos/600/400?random=dest2',
        relatedLinks: [
          { text: 'Climbing Kilimanjaro', url: '#/blog/kilimanjaro-challenge' },
          { text: 'Serengeti Migration', url: '#/blog/serengeti-great-migration' },
        ],
      },
      {
        id: 'des-3',
        name: 'Uganda',
        region: 'Horn of Africa',
        description: 'Known as the "Pearl of Africa," Uganda boasts lush landscapes, the source of the Nile, and incredible gorilla trekking.',
        imageUrl: 'https://picsum.photos/600/400?random=dest3',
        relatedLinks: [
          { text: 'Gorilla Trekking Guide', url: '#/blog/uganda-gorilla-trekking' },
          { text: 'Murchison Falls', url: '#/blog/murchison-falls-adventure' },
        ],
      },
      {
        id: 'des-4',
        name: 'Rwanda',
        region: 'Horn of Africa',
        description: 'The "Land of a Thousand Hills" is a rapidly developing country, famous for its conservation efforts and mountain gorillas.',
        imageUrl: 'https://picsum.photos/600/400?random=dest4',
        relatedLinks: [
          { text: 'Volcanoes National Park', url: '#/blog/rwanda-volcanoes' },
          { text: 'Kigali City Tour', url: '#/blog/kigali-modern' },
        ],
      },
      {
        id: 'des-5',
        name: 'Ethiopia',
        region: 'Horn of Africa',
        description: 'A land of ancient history, unique cultures, and stunning landscapes, Ethiopia offers a journey through time.',
        imageUrl: 'https://picsum.photos/600/400?random=dest5',
        relatedLinks: [
          { text: 'Rock-Hewn Churches of Lalibela', url: '#/blog/lalibela-churches' },
          { text: 'Simien Mountains Trek', url: '#/blog/simien-mountains-trek' },
        ],
      },
      {
        id: 'des-6',
        name: 'Eritrea',
        region: 'Horn of Africa',
        description: 'A country with a rich history, unique Italian colonial architecture in Asmara, and stunning Red Sea coastlines.',
        imageUrl: 'https://picsum.photos/600/400?random=dest6',
        relatedLinks: [
          { text: 'Asmara Art Deco', url: '#/blog/asmara-architecture' },
          { text: 'Red Sea Wonders', url: '#/blog/eritrea-coast' },
        ],
      },
      {
        id: 'des-7',
        name: 'Somalia',
        region: 'Horn of Africa',
        description: 'Known for its vibrant culture, long coastline, and historical trading cities, Somalia is a land of resilience.',
        imageUrl: 'https://picsum.photos/600/400?random=dest7',
        relatedLinks: [
          { text: 'Mogadishu Old City', url: '#/blog/mogadishu-history' },
          { text: 'Somali Traditions', url: '#/blog/somali-culture' },
        ],
      },
      {
        id: 'des-8',
        name: 'Djibouti',
        region: 'Horn of Africa',
        description: 'A small but strategically important nation, famous for its lunar landscapes, salt lakes, and diverse marine life.',
        imageUrl: 'https://picsum.photos/600/400?random=dest8',
        relatedLinks: [
          { text: 'Lake Assal Exploration', url: '#/blog/djibouti-assal' },
          { text: 'Dolphin Watching', url: '#/blog/djibouti-marine' },
        ],
      },
      {
        id: 'des-9',
        name: 'Sudan',
        region: 'Horn of Africa',
        description: 'Rich in ancient history, Sudan boasts more pyramids than Egypt and the confluence of the Blue and White Niles.',
        imageUrl: 'https://picsum.photos/600/400?random=dest9',
        relatedLinks: [
          { text: 'Meroe Pyramids', url: '#/blog/sudan-pyramids' },
          { text: 'Khartoum Culture', url: '#/blog/khartoum-explorations' },
        ],
      },
      {
        id: 'des-10',
        name: 'Egypt',
        region: 'Horn of Africa',
        description: 'A timeless land of pharaohs, pyramids, and ancient wonders along the majestic Nile River.',
        imageUrl: 'https://picsum.photos/600/400?random=dest10',
        relatedLinks: [
          { text: 'Pyramids of Giza', url: '#/blog/egypt-giza' },
          { text: 'Nile River Cruise', url: '#/blog/egypt-nile' },
        ],
      },
    ]);

    this.teamMembers.set([
      {
        id: 'tm-1',
        name: 'Jemila Adan',
        role: 'Founder & Lead Journalist',
        bio: 'Jemila is a seasoned journalist with over 15 years of experience covering Horn African politics and social issues. Her passion lies in telling authentic stories that empower communities.',
        imageUrl: 'https://picsum.photos/200/200?random=person1',
      },
      {
        id: 'tm-2',
        name: 'Bereket Kahsay',
        role: 'Head of Video Production',
        bio: 'Bereket is an award-winning filmmaker dedicated to capturing the beauty and complexity of Horn African culture and history through compelling visual narratives.',
        imageUrl: 'https://picsum.photos/200/200?random=person2',
      },
      {
        id: 'tm-3',
        name: 'Dr. Neema Khan',
        role: 'Senior Editor & Historian',
        bio: 'Dr. Khan specializes in pre-colonial Horn African history and provides invaluable academic rigor to Biki Production\'s historical content, ensuring accuracy and depth.',
        imageUrl: 'https://picsum.photos/200/200?random=person3',
      },
    ]);
  }
}
