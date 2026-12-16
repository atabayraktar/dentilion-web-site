// [musteriye sor] EN/DE translations are ours; the clinic should review them. The long-form text was expanded by us (general oral-health guidance, no clinic-specific claims): the clinic should review it too.
import type { Localized } from "./types";

type Section = { h: string; p: string[]; list?: string[]; after?: string };
type Post = { title: string; intro: string; sections: Section[]; excerpt: string; alt: [string, string, string] };

export const posts = [
  {
    slug: "dis-curuklerini-onlemenin-7-etkili-yolu",
    date: "2025-08-11",
    images: ["/images/stock/bamboo-brushes.webp", "/images/stock/brush-glass.webp", "/images/stock/smile-close.webp"],
    content: {
      tr: {
        alt: ["Bambu diş fırçaları ve aksesuarlar", "Bardakta duran diş fırçası", "Sağlıklı dişlerle gülümseme"],
        title: "Diş Çürüklerini Önlemenin 7 Etkili Yolu",
        excerpt: "Diş çürükleri, hem estetik hem de sağlık açısından ciddi...",
        intro:
          "Diş çürükleri, hem estetik hem de sağlık açısından ciddi sorunlara yol açabilen yaygın bir problemdir. Çürük bir gecede oluşmaz: ağızdaki bakteriler şekerleri asite çevirir, asit de mineyi aylar boyunca yavaş yavaş aşındırır. Bu süreç ağrı yapmadan ilerlediği için çoğu kişi çürüğü ancak diş sızlamaya başladığında fark eder. İyi haber şu ki doğru ağız bakımı ve beslenme alışkanlıklarıyla çürüklerin büyük ölçüde önüne geçmek mümkündür. İşte diş çürüklerini önlemenin 7 etkili yolu.",
        sections: [
          {
            h: "Düzenli ve Doğru Diş Fırçalama",
            p: [
              "Dişlerinizi günde en az iki kez, florürlü diş macunu ile fırçalamak çürük riskini büyük ölçüde azaltır. Fırçalama süresi en az iki dakika olmalıdır; çoğu insan bunun yarısı kadar bile fırçalamaz.",
              "Fırçayı diş etine doğru yaklaşık 45 derecelik açıyla tutun ve küçük, nazik dairesel hareketlerle ilerleyin. Sert ve hızlı fırçalamak mineye ve diş etine zarar verir, plağı daha iyi temizlemez. Fırçanızı üç ayda bir ya da kılları dağıldığında değiştirin.",
            ],
            list: ["Sabah kahvaltıdan sonra", "Gece yatmadan önce"],
            after: "Fırçalarken diş yüzeylerine, diş etine ve dilinize de dikkat edin. Gece fırçalaması özellikle önemlidir, çünkü uyurken tükürük azalır ve bakteriler daha rahat çoğalır.",
          },
          {
            h: "Diş İpi Kullanmayı İhmal Etmeyin",
            p: [
              "Fırça kıllarının ulaşamadığı diş araları, bakteri plağı ve yemek artıkları için idealdir. Çürüklerin önemli bir kısmı tam da bu bölgelerde başlar. Günlük diş ipi kullanımı, çürüklerin diş aralarında oluşmasını önler ve diş eti hastalıklarının da önüne geçer.",
              "İpi iki diş arasına nazikçe sokup dişin yüzeyine C şeklinde sarın ve diş eti çizgisinin hemen altına kadar inip çıkın. Diş ipini kullanmayı zor buluyorsanız arayüz fırçaları veya ağız duşu iyi bir alternatif olabilir; hangisinin size uygun olduğunu hekiminize sorabilirsiniz.",
            ],
          },
          {
            h: "Şekerli ve Asitli Gıdalardan Kaçının",
            p: [
              "Şeker, ağızdaki bakteriler tarafından asite dönüştürülür ve bu asit mine tabakasına zarar verir. Burada önemli olan şekerin miktarından çok, dişlerin şekerle ne sıklıkla temas ettiğidir. Gün boyu küçük porsiyonlarla şekerli bir şeyler atıştırmak, tek seferde bir tatlı yemekten daha zararlıdır; çünkü ağız hiçbir zaman asitten kurtulamaz.",
            ],
            list: ["Gazlı içecekler", "Şekerlemeler", "Fazla tüketilen meyve suları"],
            after: "Bunları sınırlamak diş sağlığınız için önemlidir. Tatlı yemeyi tamamen bırakmanız gerekmez: ana öğünün hemen ardından yemek, aralara yaymaktan daha iyidir. Asitli bir şey içtikten sonra hemen fırçalamak yerine yarım saat kadar bekleyin, çünkü asit mineyi geçici olarak yumuşatır.",
          },
          {
            h: "Düzenli Diş Hekimi Kontrolleri",
            p: [
              "Yılda en az iki kez diş hekimine gitmek, erken dönemde oluşabilecek çürükleri fark edip tedavi etmeyi sağlar. Erken yakalanan bir çürük genellikle küçük bir dolguyla çözülür; geciktirilen çürük ise kanal tedavisine, hatta diş kaybına kadar gidebilir.",
              "Profesyonel temizlik de diş minesini güçlendirir. Evde fırçayla temizleyemediğiniz diş taşları, çürüğe ve diş eti iltihabına zemin hazırlar. Kontrolde hekiminiz gerekirse röntgenle gözle görünmeyen diş arası çürüklerini de tarar.",
            ],
          },
          {
            h: "Yeterli Su İçmek",
            p: [
              "Su, ağızda asit oranını dengeler ve yemek artıklarını uzaklaştırır. Tükürük de dişleri doğal olarak koruyan en önemli savunma hattıdır; yeterli su içmek tükürük akışını destekler. Ağız kuruluğu, çürük riskini belirgin biçimde artırır.",
              "Florürlü içme suları, diş minesini korumaya yardımcı olur. Yemeklerden sonra bir bardak su içmek, fırçalama imkânı olmadığında basit ama etkili bir önlemdir. Şekersiz sakız çiğnemek de tükürük salgısını artırarak benzer bir etki yapar.",
            ],
          },
          {
            h: "Sağlıklı Beslenme Alışkanlıkları",
            p: [
              "Kalsiyum, fosfor ve D vitamini açısından zengin gıdalar diş yapısını güçlendirir. Dengeli beslenme yalnızca genel sağlık için değil, dişlerin yapısını ve diş etlerinin direncini korumak için de gereklidir.",
              "Lifli, çiğnemeyi gerektiren sebze ve meyveler dişlerin yüzeyini doğal olarak temizlemeye yardımcı olur. Yumuşak, yapışkan ve rafine karbonhidratlı gıdalar ise dişlere yapışıp bakterilere uzun süre besin sağlar.",
            ],
            list: ["Süt ve süt ürünleri", "Yeşil yapraklı sebzeler", "Fındık ve badem"],
          },
          {
            h: "Florür Takviyesinden Yararlanın",
            p: [
              "Florür, diş minesini onarır ve çürük oluşumunu engeller. Florürlü diş macunları, gargaralar ve diş hekimi tarafından uygulanan florür tedavileri oldukça etkilidir. Başlangıç evresindeki çürükler, florür sayesinde bazen dolgu gerekmeden durdurulabilir.",
              "Çürük riski yüksek olan kişilerde, özellikle çocuklarda ve ortodontik tedavi gören hastalarda, hekim kontrolünde florür vernik uygulaması ve fissür örtücüler ek koruma sağlar. Hangi florür düzeyinin size uygun olduğunu hekiminize danışarak belirleyin.",
            ],
          },
          {
            h: "Sonuç: Küçük Alışkanlıklar, Büyük Fark",
            p: [
              "Çürük önleme, pahalı veya karmaşık bir şey değildir; her gün tekrarlanan küçük alışkanlıkların toplamıdır. Doğru fırçalama, diş ipi, bilinçli beslenme ve düzenli kontroller bir araya geldiğinde dişlerinizi yıllarca sağlıklı tutabilirsiniz.",
              "Dişlerinizde sızlama, renk değişikliği veya gözle görülür bir çukur fark ederseniz beklemeyin. Muayene için bize ulaşabilirsiniz.",
            ],
          },
        ],
      },
      en: {
        alt: ["Bamboo toothbrushes and accessories", "Toothbrush standing in a glass", "A smile with healthy teeth"],
        title: "7 Effective Ways to Prevent Tooth Decay",
        excerpt: "Tooth decay is a common problem that can cause serious issues, both aesthetic and for your health...",
        intro:
          "Tooth decay is a common problem that can cause serious issues, both aesthetic and for your health. Decay does not appear overnight: bacteria in your mouth turn sugars into acid, and that acid wears the enamel away slowly over months. Because the process is painless, most people only notice it once a tooth starts to hurt. The good news is that with proper oral care and eating habits, most decay can be prevented. Here are 7 effective ways to do it.",
        sections: [
          {
            h: "Brush Regularly and Correctly",
            p: [
              "Brushing at least twice a day with fluoride toothpaste greatly reduces the risk of decay. Aim for at least two minutes each time; most people brush for less than half of that.",
              "Hold the brush at about a 45-degree angle to the gum line and work in small, gentle circles. Hard, fast brushing damages enamel and gums without cleaning plaque any better. Replace your brush every three months, or sooner if the bristles are splayed.",
            ],
            list: ["In the morning after breakfast", "At night before going to bed"],
            after: "Pay attention to the tooth surfaces, the gums and your tongue. Brushing at night matters most, because saliva flow drops during sleep and bacteria multiply more easily.",
          },
          {
            h: "Do Not Skip Flossing",
            p: [
              "The spaces between teeth that bristles cannot reach are ideal for plaque and food debris, and a large share of cavities start exactly there. Daily flossing prevents decay between teeth and also protects against gum disease.",
              "Slide the floss gently between two teeth, wrap it around the tooth in a C shape and move it up and down just below the gum line. If flossing is difficult for you, interdental brushes or a water flosser can be a good alternative; ask your dentist which suits you.",
            ],
          },
          {
            h: "Avoid Sugary and Acidic Foods",
            p: [
              "Bacteria in the mouth convert sugar into acid, and this acid damages the enamel layer. What matters most is not how much sugar you eat but how often your teeth come into contact with it. Snacking on sweet things in small portions all day is worse than eating one dessert, because your mouth never gets a break from acid.",
            ],
            list: ["Fizzy drinks", "Sweets and candy", "Excessive fruit juice"],
            after: "Limiting these is important for your dental health. You do not have to give up sweets completely: having them right after a main meal is better than spreading them across the day. After something acidic, wait about half an hour before brushing, since acid temporarily softens enamel.",
          },
          {
            h: "Regular Dental Check-ups",
            p: [
              "Visiting the dentist at least twice a year lets you spot and treat decay at an early stage. A cavity caught early is usually solved with a small filling; one left untreated can lead to root canal treatment or even tooth loss.",
              "Professional cleaning also strengthens enamel. Tartar that you cannot remove with a brush at home sets the stage for decay and gum inflammation. During the check-up your dentist can also use X-rays to look for cavities between the teeth that cannot be seen.",
            ],
          },
          {
            h: "Drink Enough Water",
            p: [
              "Water balances the acid level in the mouth and washes away food debris. Saliva is also the most important natural defence for your teeth, and drinking enough water supports saliva flow. A dry mouth clearly raises the risk of decay.",
              "Fluoridated drinking water helps protect the enamel. A glass of water after meals is a simple but effective measure when you cannot brush, and chewing sugar-free gum has a similar effect by increasing saliva.",
            ],
          },
          {
            h: "Healthy Eating Habits",
            p: [
              "Foods rich in calcium, phosphorus and vitamin D strengthen tooth structure. A balanced diet matters not only for general health but also for the structure of your teeth and the resilience of your gums.",
              "Fibrous vegetables and fruit that need chewing help clean tooth surfaces naturally. Soft, sticky foods and refined carbohydrates cling to teeth and feed bacteria for a long time.",
            ],
            list: ["Milk and dairy products", "Leafy green vegetables", "Hazelnuts and almonds"],
          },
          {
            h: "Make Use of Fluoride",
            p: [
              "Fluoride repairs enamel and prevents decay. Fluoride toothpaste, mouthwash and fluoride treatments applied by the dentist are very effective. Early-stage decay can sometimes be stopped with fluoride without needing a filling.",
              "For people at high risk of decay, especially children and patients in orthodontic treatment, fluoride varnish and fissure sealants applied under a dentist's supervision give extra protection. Ask your dentist which fluoride level suits you.",
            ],
          },
          {
            h: "Conclusion: Small Habits, a Big Difference",
            p: [
              "Preventing decay is neither expensive nor complicated; it is the sum of small habits repeated every day. Proper brushing, flossing, mindful eating and regular check-ups together can keep your teeth healthy for years.",
              "If you notice sensitivity, discolouration or a visible pit in a tooth, do not wait. Get in touch with us for an examination.",
            ],
          },
        ],
      },
      de: {
        alt: ["Bambus-Zahnbürsten und Zubehör", "Zahnbürste im Glas", "Lächeln mit gesunden Zähnen"],
        title: "7 wirksame Wege, Karies vorzubeugen",
        excerpt: "Karies ist ein weit verbreitetes Problem, das sowohl ästhetisch als auch gesundheitlich ernste Folgen haben kann...",
        intro:
          "Karies ist ein weit verbreitetes Problem, das sowohl ästhetisch als auch gesundheitlich ernste Folgen haben kann. Sie entsteht nicht über Nacht: Bakterien im Mund wandeln Zucker in Säure um, und diese Säure greift den Zahnschmelz über Monate langsam an. Da der Vorgang schmerzfrei verläuft, bemerken die meisten Menschen Karies erst, wenn ein Zahn wehtut. Die gute Nachricht: Mit richtiger Mundpflege und Ernährung lässt sich Karies größtenteils vermeiden. Hier sind 7 wirksame Wege.",
        sections: [
          {
            h: "Regelmäßig und richtig Zähne putzen",
            p: [
              "Zweimal täglich mit fluoridhaltiger Zahnpasta zu putzen senkt das Kariesrisiko erheblich. Putzen Sie jedes Mal mindestens zwei Minuten; die meisten Menschen putzen nicht einmal halb so lange.",
              "Halten Sie die Bürste in einem Winkel von etwa 45 Grad zum Zahnfleischrand und putzen Sie mit kleinen, sanften Kreisbewegungen. Hartes, schnelles Putzen schädigt Schmelz und Zahnfleisch, ohne den Belag besser zu entfernen. Wechseln Sie die Bürste alle drei Monate oder früher, wenn die Borsten abstehen.",
            ],
            list: ["Morgens nach dem Frühstück", "Abends vor dem Schlafengehen"],
            after: "Achten Sie dabei auf die Zahnflächen, das Zahnfleisch und die Zunge. Das abendliche Putzen ist besonders wichtig, weil der Speichelfluss im Schlaf nachlässt und sich Bakterien leichter vermehren.",
          },
          {
            h: "Zahnseide nicht vergessen",
            p: [
              "Die Zahnzwischenräume, die die Borsten nicht erreichen, sind ideal für Plaque und Speisereste, und ein großer Teil der Karies beginnt genau dort. Tägliche Zahnseide beugt Karies zwischen den Zähnen vor und schützt zusätzlich vor Zahnfleischerkrankungen.",
              "Führen Sie die Zahnseide sanft zwischen zwei Zähne, legen Sie sie C-förmig um den Zahn und bewegen Sie sie knapp unter dem Zahnfleischrand auf und ab. Fällt Ihnen Zahnseide schwer, sind Zahnzwischenraumbürsten oder eine Munddusche gute Alternativen; fragen Sie Ihre Zahnärztin oder Ihren Zahnarzt, was zu Ihnen passt.",
            ],
          },
          {
            h: "Zuckerhaltige und saure Lebensmittel meiden",
            p: [
              "Zucker wird von Bakterien im Mund in Säure umgewandelt, und diese Säure schädigt den Zahnschmelz. Entscheidend ist weniger die Menge des Zuckers als die Häufigkeit, mit der die Zähne damit in Kontakt kommen. Über den Tag verteilt kleine süße Snacks zu essen ist schädlicher als ein einzelnes Dessert, weil der Mund nie zur Ruhe von der Säure kommt.",
            ],
            list: ["Softdrinks", "Süßigkeiten", "Übermäßig viel Fruchtsaft"],
            after: "Diese zu begrenzen ist wichtig für Ihre Zahngesundheit. Sie müssen nicht ganz auf Süßes verzichten: Direkt nach der Hauptmahlzeit ist besser als über den Tag verteilt. Nach etwas Saurem warten Sie etwa eine halbe Stunde mit dem Putzen, da Säure den Schmelz vorübergehend aufweicht.",
          },
          {
            h: "Regelmäßige Kontrollen beim Zahnarzt",
            p: [
              "Mindestens zweimal im Jahr zum Zahnarzt zu gehen ermöglicht es, Karies im Frühstadium zu erkennen und zu behandeln. Eine früh entdeckte Karies lässt sich meist mit einer kleinen Füllung beheben; unbehandelt kann sie bis zur Wurzelbehandlung oder zum Zahnverlust führen.",
              "Auch die professionelle Zahnreinigung stärkt den Zahnschmelz. Zahnstein, den Sie zu Hause nicht entfernen können, begünstigt Karies und Zahnfleischentzündung. Bei der Kontrolle kann Ihr Zahnarzt außerdem per Röntgenbild nach Karies zwischen den Zähnen suchen, die man nicht sehen kann.",
            ],
          },
          {
            h: "Ausreichend Wasser trinken",
            p: [
              "Wasser gleicht den Säuregehalt im Mund aus und spült Speisereste weg. Speichel ist zudem die wichtigste natürliche Schutzbarriere der Zähne, und ausreichendes Trinken unterstützt den Speichelfluss. Ein trockener Mund erhöht das Kariesrisiko deutlich.",
              "Fluoridiertes Trinkwasser hilft, den Zahnschmelz zu schützen. Ein Glas Wasser nach dem Essen ist eine einfache, aber wirksame Maßnahme, wenn Sie nicht putzen können; zuckerfreier Kaugummi wirkt ähnlich, weil er den Speichelfluss anregt.",
            ],
          },
          {
            h: "Gesunde Essgewohnheiten",
            p: [
              "Lebensmittel, die reich an Kalzium, Phosphor und Vitamin D sind, stärken die Zahnsubstanz. Eine ausgewogene Ernährung ist nicht nur für die allgemeine Gesundheit wichtig, sondern auch für die Struktur der Zähne und die Widerstandsfähigkeit des Zahnfleischs.",
              "Faserreiches Gemüse und Obst, das gekaut werden muss, hilft, die Zahnoberflächen auf natürliche Weise zu reinigen. Weiche, klebrige Speisen und raffinierte Kohlenhydrate bleiben an den Zähnen haften und ernähren Bakterien lange.",
            ],
            list: ["Milch und Milchprodukte", "Grünes Blattgemüse", "Haselnüsse und Mandeln"],
          },
          {
            h: "Fluorid nutzen",
            p: [
              "Fluorid repariert den Zahnschmelz und verhindert Karies. Fluoridzahnpasta, Mundspülungen und Fluoridbehandlungen beim Zahnarzt sind sehr wirksam. Beginnende Karies lässt sich mit Fluorid manchmal stoppen, ohne dass eine Füllung nötig wird.",
              "Bei hohem Kariesrisiko, besonders bei Kindern und Patienten in kieferorthopädischer Behandlung, bieten Fluoridlack und Fissurenversiegelung unter zahnärztlicher Aufsicht zusätzlichen Schutz. Fragen Sie Ihren Zahnarzt, welche Fluoridmenge für Sie passt.",
            ],
          },
          {
            h: "Fazit: Kleine Gewohnheiten, große Wirkung",
            p: [
              "Kariesvorbeugung ist weder teuer noch kompliziert; sie ist die Summe kleiner Gewohnheiten, die man jeden Tag wiederholt. Richtiges Putzen, Zahnseide, bewusste Ernährung und regelmäßige Kontrollen halten Ihre Zähne jahrelang gesund.",
              "Wenn Sie Empfindlichkeit, Verfärbungen oder ein sichtbares Loch in einem Zahn bemerken, warten Sie nicht. Kontaktieren Sie uns für eine Untersuchung.",
            ],
          },
        ],
      },
    } satisfies Localized<Post>,
  },
  {
    slug: "dis-agrisi-ne-zaman-doktora-gidilmeli",
    date: "2025-09-15",
    images: ["/images/stock/xray-tablet.webp", "/images/stock/dental-chair.webp", "/images/stock/clinic-room-blue.webp"],
    content: {
      tr: {
        alt: ["Tabletteki panoramik diş röntgeni", "Diş hekimi muayene koltuğu", "Aydınlık diş kliniği muayene odası"],
        title: "Diş Ağrısı: Ne Zaman Diş Hekimine Gitmeli?",
        excerpt: "Her diş ağrısı aynı değildir. Hangi belirtilerin beklemeye gelmediğini anlatıyoruz...",
        intro:
          "Diş ağrısı çoğu zaman bir şeylerin ters gittiğini gösteren ilk işarettir. Bazı ağrılar kendiliğinden geçer, bazıları ise tedavi edilmezse büyür ve çok daha karmaşık, daha pahalı bir tedaviyi gerektirir. Ağrının şiddeti, süresi ve tetikleyicisi, altta yatan sorun hakkında önemli ipuçları verir. Bu yazıda diş ağrısının en sık nedenlerini, hangi durumlarda beklememeniz gerektiğini ve ağrı başladığında neler yapabileceğinizi özetliyoruz.",
        sections: [
          {
            h: "Diş Ağrısı Neden Olur?",
            p: [
              "Diş ağrısının en yaygın nedeni, mineyi aşıp dişin iç dokusuna ulaşan çürüktür. Bunun dışında kırık veya çatlak dişler, eski dolguların altında oluşan çürükler, diş eti hastalıkları, diş kökündeki enfeksiyon (apse) ve gömülü yirmi yaş dişleri de ağrıya yol açabilir.",
              "Bazen ağrı dişin kendisinden değil, çevresinden gelir. Sinüzit, çene eklemi sorunları veya diş sıkma ve gıcırdatma da diş ağrısı gibi hissedilebilir. Bu yüzden ağrının kaynağını kendi başınıza tahmin etmek yerine muayene ettirmek en güvenli yoldur.",
            ],
          },
          {
            h: "Ağrının Türü Ne Anlatır?",
            p: ["Ağrının nasıl hissedildiği, nedenine dair ipucu verir. Bunlar kesin tanı yerine geçmez, ama hekime anlatırken çok işe yarar."],
            list: [
              "Sıcak veya soğukta kısa süren sızlama: genellikle dentin hassasiyeti veya başlangıç çürüğü",
              "Gece uykudan uyandıran zonklayıcı ağrı: sinir iltihabı olasılığı",
              "Çiğnerken ya da dişe basınca olan ağrı: çatlak diş, yüksek dolgu veya kök ucu iltihabı",
              "Diş etinde şişlik ve sürekli ağrı: apse veya diş eti iltihabı",
            ],
          },
          {
            h: "Hemen Randevu Almanız Gereken Belirtiler",
            p: ["Aşağıdaki belirtilerden biri varsa ağrının kendiliğinden geçmesini beklemeyin."],
            list: ["İki günden uzun süren ağrı", "Yüzde veya çenede şişlik", "Ateşle birlikte gelen diş ağrısı", "Sıcak ve soğuğa uzun süre devam eden hassasiyet"],
            after: "Yüzde yayılan şişlik, yutkunma veya nefes almada güçlük ya da yüksek ateş varsa vakit kaybetmeden bir sağlık kuruluşuna başvurun; bu durum acil müdahale gerektirebilir.",
          },
          {
            h: "Ağrı Kesici Kalıcı Çözüm Değildir",
            p: [
              "Ağrı kesiciler yalnızca belirtiyi geçici olarak bastırır. Asıl neden olan çürük, kırık veya enfeksiyon tedavi edilmedikçe ağrı geri döner. Ağrının kesilmesi sorunun geçtiği anlamına gelmez; hatta sinir ölürse ağrı tamamen kesilebilir ve enfeksiyon sessizce ilerleyebilir.",
              "Ağrı kesiciyi doğrudan diş etine veya yanağa koymak ise mukozayı yakar ve hasar verir. İlaç kullanımı konusunda dozu ve süreyi aşmayın, ilaç kullandığınız hastalıklar veya alerjiniz varsa mutlaka hekiminize söyleyin.",
            ],
          },
          {
            h: "Hekime Gidene Kadar Neler Yapabilirsiniz?",
            p: ["Randevu gününe kadar rahatlamak için basit önlemler alabilirsiniz. Bunlar tedavinin yerine geçmez, yalnızca süreci kolaylaştırır."],
            list: [
              "Ilık tuzlu suyla ağzınızı çalkalayın",
              "Ağrılı tarafta sert, çok sıcak veya çok soğuk yiyeceklerden kaçının",
              "Dişlerinizi nazikçe fırçalamaya ve diş ipi kullanmaya devam edin",
              "Yüzde şişlik varsa dıştan soğuk kompres uygulayın, sıcak kompres kullanmayın",
              "Başınızı yastıkta biraz yüksekte tutarak uyuyun",
            ],
          },
          {
            h: "Muayenede Neler Yapılır?",
            p: [
              "Hekiminiz önce şikâyetinizi dinler, ağrının ne zaman ve hangi durumlarda başladığını sorar. Ardından ağzınızı muayene eder, dişlere hafifçe vurarak ve soğuk testi uygulayarak ağrılı dişi belirler. Gerekirse röntgen çeker.",
              "Nedene göre dolgu, kanal tedavisi, diş eti tedavisi veya başka bir uygulama planlanır. Erken gelen hastalarda çoğu zaman tek seansta çözülebilen basit bir tedavi yeterli olur. Tedavi öncesinde işlemin nasıl yapılacağı, kaç seans süreceği ve olası alternatifler size anlatılır.",
            ],
          },
          {
            h: "Ağrı Başlamadan Önce Önlem Almak",
            p: [
              "Diş ağrısının büyük bölümü önlenebilir. Düzenli fırçalama ve diş ipi, şekerli atıştırmalıkları sınırlamak ve yılda en az iki kez kontrole gitmek, çürüğün ağrı yapacak aşamaya gelmesini engeller.",
              "Gece diş sıkıyor veya gıcırdatıyorsanız hekiminizden gece plağı hakkında bilgi alın. Sert cisimleri dişlerinizle kırmak, çatlak ve kırıklara yol açar; bundan kaçının.",
            ],
          },
          {
            h: "Sonuç",
            p: [
              "Diş ağrısı vücudunuzun size bir şeyin ilgilenilmesi gerektiğini söylemesidir. Ağrıyı görmezden gelmek sorunu çözmez, yalnızca büyütür. Şikâyetiniz başladıysa bizimle iletişime geçip muayene için randevu alabilirsiniz.",
            ],
          },
        ],
      },
      en: {
        alt: ["Panoramic dental X-ray on a tablet", "Dentist examination chair", "Bright dental clinic examination room"],
        title: "Toothache: When Should You See a Dentist?",
        excerpt: "Not every toothache is the same. We explain which symptoms should not be left waiting...",
        intro:
          "A toothache is often the first sign that something is wrong. Some pains pass on their own, while others grow if left untreated and call for a far more complex and expensive treatment. The intensity, duration and trigger of the pain give important clues about the underlying problem. In this article we summarise the most common causes of toothache, the situations in which you should not wait, and what you can do when the pain starts.",
        sections: [
          {
            h: "What Causes a Toothache?",
            p: [
              "The most common cause of toothache is decay that has broken through the enamel and reached the inner tissue of the tooth. Cracked or fractured teeth, decay under old fillings, gum disease, infection at the tooth root (abscess) and impacted wisdom teeth can also cause pain.",
              "Sometimes the pain does not come from the tooth itself but from its surroundings. Sinusitis, jaw joint problems, or clenching and grinding can feel like a toothache. That is why having it examined is safer than guessing the source yourself.",
            ],
          },
          {
            h: "What Does the Type of Pain Tell You?",
            p: ["How the pain feels offers clues about its cause. These do not replace a diagnosis, but they help a lot when you describe them to your dentist."],
            list: [
              "Short twinges with hot or cold: usually dentin sensitivity or early decay",
              "Throbbing pain that wakes you at night: possible nerve inflammation",
              "Pain when chewing or pressing on the tooth: cracked tooth, high filling or root-tip inflammation",
              "Swollen gum with constant pain: abscess or gum infection",
            ],
          },
          {
            h: "Symptoms That Need an Appointment Right Away",
            p: ["If you have any of the following symptoms, do not wait for the pain to pass on its own."],
            list: ["Pain lasting more than two days", "Swelling in the face or jaw", "Toothache together with a fever", "Sensitivity to hot and cold that lingers"],
            after: "If swelling spreads across the face, if you have difficulty swallowing or breathing, or a high fever, go to a medical facility without delay; this may need urgent care.",
          },
          {
            h: "Painkillers Are Not a Permanent Solution",
            p: [
              "Painkillers only suppress the symptom temporarily. Unless the decay, fracture or infection behind it is treated, the pain returns. The pain stopping does not mean the problem is gone; if the nerve dies, the pain can disappear completely while the infection spreads silently.",
              "Placing a painkiller directly on the gum or cheek burns the mucosa and causes damage. Do not exceed the dose or duration, and tell your dentist about any conditions or allergies you have.",
            ],
          },
          {
            h: "What Can You Do Until You See the Dentist?",
            p: ["Simple measures can ease things until your appointment. They do not replace treatment; they only make the wait easier."],
            list: [
              "Rinse your mouth with lukewarm salt water",
              "Avoid hard, very hot or very cold food on the painful side",
              "Keep brushing gently and flossing",
              "If your face is swollen, apply a cold compress from the outside, not a hot one",
              "Sleep with your head slightly raised on the pillow",
            ],
          },
          {
            h: "What Happens During the Examination?",
            p: [
              "Your dentist first listens to your complaint and asks when and in which situations the pain started. Then they examine your mouth and identify the painful tooth by gently tapping and with a cold test. If needed, an X-ray is taken.",
              "Depending on the cause, a filling, root canal treatment, gum treatment or another procedure is planned. For patients who come early, a simple treatment that can often be completed in a single visit is usually enough. Before treatment you are told how the procedure will be done, how many visits it takes and what the alternatives are.",
            ],
          },
          {
            h: "Taking Precautions Before the Pain Starts",
            p: [
              "Most toothache can be prevented. Regular brushing and flossing, limiting sugary snacks and going for a check-up at least twice a year keep decay from reaching the stage where it hurts.",
              "If you clench or grind your teeth at night, ask your dentist about a night guard. Using your teeth to crack hard objects leads to cracks and fractures, so avoid it.",
            ],
          },
          {
            h: "Conclusion",
            p: [
              "A toothache is your body telling you that something needs attention. Ignoring it does not solve the problem, it only makes it bigger. If your complaint has started, you can contact us and book an examination.",
            ],
          },
        ],
      },
      de: {
        alt: ["Zahnärztliches Panoramaröntgenbild auf einem Tablet", "Zahnärztlicher Behandlungsstuhl", "Heller Untersuchungsraum einer Zahnklinik"],
        title: "Zahnschmerzen: Wann sollten Sie zum Zahnarzt?",
        excerpt: "Nicht jeder Zahnschmerz ist gleich. Wir erklären, bei welchen Anzeichen Sie nicht warten sollten...",
        intro:
          "Zahnschmerzen sind oft das erste Anzeichen dafür, dass etwas nicht stimmt. Manche Schmerzen vergehen von selbst, andere werden ohne Behandlung schlimmer und erfordern eine deutlich aufwendigere und teurere Therapie. Stärke, Dauer und Auslöser des Schmerzes geben wichtige Hinweise auf das zugrunde liegende Problem. In diesem Beitrag fassen wir die häufigsten Ursachen von Zahnschmerzen zusammen, nennen Situationen, in denen Sie nicht warten sollten, und zeigen, was Sie bei Schmerzen tun können.",
        sections: [
          {
            h: "Was verursacht Zahnschmerzen?",
            p: [
              "Die häufigste Ursache ist Karies, die den Zahnschmelz durchbrochen und das Innere des Zahns erreicht hat. Auch gebrochene oder angerissene Zähne, Karies unter alten Füllungen, Zahnfleischerkrankungen, Entzündungen an der Zahnwurzel (Abszess) und verlagerte Weisheitszähne können Schmerzen auslösen.",
              "Manchmal kommt der Schmerz nicht vom Zahn selbst, sondern aus der Umgebung. Nebenhöhlenentzündung, Kiefergelenkprobleme oder Zähneknirschen und -pressen können sich wie Zahnschmerzen anfühlen. Deshalb ist eine Untersuchung sicherer, als die Ursache selbst zu erraten.",
            ],
          },
          {
            h: "Was verrät die Art des Schmerzes?",
            p: ["Wie sich der Schmerz anfühlt, gibt Hinweise auf die Ursache. Das ersetzt keine Diagnose, hilft aber sehr, wenn Sie es Ihrem Zahnarzt beschreiben."],
            list: [
              "Kurzes Ziehen bei Heiß oder Kalt: meist Dentinempfindlichkeit oder beginnende Karies",
              "Pochender Schmerz, der nachts aufweckt: mögliche Nervenentzündung",
              "Schmerz beim Kauen oder Draufbeißen: Zahnriss, zu hohe Füllung oder Entzündung der Wurzelspitze",
              "Geschwollenes Zahnfleisch mit Dauerschmerz: Abszess oder Zahnfleischentzündung",
            ],
          },
          {
            h: "Anzeichen, bei denen Sie sofort einen Termin brauchen",
            p: ["Bei einem der folgenden Anzeichen sollten Sie nicht warten, bis der Schmerz von selbst vergeht."],
            list: ["Schmerzen, die länger als zwei Tage anhalten", "Schwellung im Gesicht oder am Kiefer", "Zahnschmerzen mit Fieber", "Lang anhaltende Empfindlichkeit auf Heiß und Kalt"],
            after: "Breitet sich die Schwellung im Gesicht aus, haben Sie Schluck- oder Atembeschwerden oder hohes Fieber, suchen Sie unverzüglich eine medizinische Einrichtung auf; das kann ein Notfall sein.",
          },
          {
            h: "Schmerzmittel sind keine Dauerlösung",
            p: [
              "Schmerzmittel unterdrücken das Symptom nur vorübergehend. Solange die Karies, der Bruch oder die Entzündung dahinter nicht behandelt wird, kommt der Schmerz zurück. Dass der Schmerz aufhört, heißt nicht, dass das Problem verschwunden ist; stirbt der Nerv ab, kann der Schmerz ganz verschwinden, während die Entzündung unbemerkt voranschreitet.",
              "Ein Schmerzmittel direkt auf das Zahnfleisch oder die Wange zu legen verätzt die Schleimhaut und richtet Schaden an. Überschreiten Sie Dosis und Dauer nicht und sagen Sie Ihrem Zahnarzt, welche Erkrankungen oder Allergien Sie haben.",
            ],
          },
          {
            h: "Was können Sie bis zum Termin tun?",
            p: ["Einfache Maßnahmen können die Zeit bis zum Termin erleichtern. Sie ersetzen keine Behandlung, sondern machen das Warten nur angenehmer."],
            list: [
              "Spülen Sie den Mund mit lauwarmem Salzwasser",
              "Meiden Sie auf der schmerzenden Seite harte, sehr heiße oder sehr kalte Speisen",
              "Putzen Sie weiter sanft und benutzen Sie Zahnseide",
              "Bei Gesichtsschwellung kühlen Sie von außen, nicht mit Wärme",
              "Schlafen Sie mit leicht erhöhtem Kopf",
            ],
          },
          {
            h: "Was passiert bei der Untersuchung?",
            p: [
              "Ihr Zahnarzt hört zunächst Ihre Beschwerden an und fragt, wann und in welchen Situationen der Schmerz begonnen hat. Dann untersucht er den Mund und bestimmt den schmerzenden Zahn durch leichtes Klopfen und einen Kältetest. Bei Bedarf wird ein Röntgenbild gemacht.",
              "Je nach Ursache wird eine Füllung, Wurzelbehandlung, Zahnfleischbehandlung oder ein anderes Verfahren geplant. Bei Patienten, die früh kommen, reicht oft eine einfache Behandlung, die häufig in einer Sitzung erledigt ist. Vor der Behandlung wird Ihnen erklärt, wie der Eingriff abläuft, wie viele Sitzungen nötig sind und welche Alternativen es gibt.",
            ],
          },
          {
            h: "Vorbeugen, bevor der Schmerz beginnt",
            p: [
              "Der größte Teil der Zahnschmerzen lässt sich vermeiden. Regelmäßiges Putzen und Zahnseide, wenig Zuckersnacks und mindestens zwei Kontrollen im Jahr verhindern, dass Karies das schmerzhafte Stadium erreicht.",
              "Wenn Sie nachts mit den Zähnen knirschen oder pressen, fragen Sie Ihren Zahnarzt nach einer Aufbissschiene. Harte Gegenstände mit den Zähnen zu knacken führt zu Rissen und Brüchen, vermeiden Sie das.",
            ],
          },
          {
            h: "Fazit",
            p: [
              "Zahnschmerzen sind das Signal Ihres Körpers, dass etwas Aufmerksamkeit braucht. Den Schmerz zu ignorieren löst das Problem nicht, sondern vergrößert es nur. Haben Ihre Beschwerden begonnen, können Sie uns kontaktieren und einen Untersuchungstermin vereinbaren.",
            ],
          },
        ],
      },
    } satisfies Localized<Post>,
  },
  {
    slug: "cocuklarda-dis-sagligi-icin-5-ipucu",
    date: "2025-10-06",
    images: ["/images/stock/smile-toothpaste.webp", "/images/stock/kids-brush.webp", "/images/stock/bamboo-brush-counter.webp"],
    content: {
      tr: {
        alt: ["Diş macunuyla yapılmış gülümseme", "Çocuklar için silikon diş fırçaları", "Bambu diş fırçası ve diş macunu"],
        title: "Çocuklarda Diş Sağlığı İçin 5 İpucu",
        excerpt: "Sağlıklı bir gülümseme için alışkanlıklar küçük yaşta başlar...",
        intro:
          "Çocukluk döneminde kazanılan ağız bakımı alışkanlıkları ömür boyu sürer. Süt dişleri de kalıcı dişler kadar önemlidir: çiğnemeyi, konuşmayı ve kalıcı dişlerin yerini korurlar. Süt dişlerinde gelişen çürük, ağrıya, enfeksiyona ve kalıcı dişlerin bozuk çıkmasına yol açabilir. İşte ailelerin kolayca uygulayabileceği 5 pratik ipucu.",
        sections: [
          {
            h: "Fırçalamayı Oyuna Çevirin",
            p: [
              "Çocuğunuzla birlikte fırçalayın ve süreyi iki dakikaya tamamlamaya çalışın. Yaşına uygun, küçük başlıklı ve yumuşak kıllı bir fırça seçin. Bir şarkı, kum saati veya telefondaki bir sayaç süreyi eğlenceli hale getirir.",
              "Çocuğunuza kendi fırçasını ve diş macununu seçtirmek isteği artırır. Ancak yedi sekiz yaşına kadar fırçalamanın tamamını çocuğa bırakmayın; bu yaşa kadar el becerisi yeterli gelişmediği için ebeveyn kontrolü ya da tamamlaması gerekir. Özellikle gece fırçalamasını siz bitirin.",
              "Florür, çürüğe karşı en etkili korumalardan biridir. Diş çıkarma döneminden itibaren pirinç tanesi büyüklüğünde, üç yaşından sonra bezelye büyüklüğünde florürlü macun kullanılması genel olarak önerilir. Çocuğun macunu yutmamasına, fırçalama sonrası tükürmesine dikkat edin ve ağzı bol suyla çalkalatmayın; florür bir süre ağızda kalınca daha etkilidir.",
              "Hangi florür düzeyinin çocuğunuz için uygun olduğunu, yaşına ve çürük riskine göre diş hekiminize danışarak belirleyin.",
            ],
          },
          {
            h: "Şekerli Atıştırmalıkları Sınırlayın",
            p: [
              "Gün içine yayılan şekerli atıştırmalıklar çürük riskini artırır. Önemli olan miktardan çok sıklıktır: gün boyu yudum yudum içilen şekerli bir içecek, dişleri sürekli asit altında bırakır.",
            ],
            list: ["Meyve suyu yerine su", "Şekerleme yerine meyve veya peynir", "Yatmadan önce şekerli içecek vermeyin"],
            after: "Biberon veya emziği bal, pekmez ya da reçelle tatlandırmayın. Çocuk uykuya dalarken süt veya şekerli içecek içiyorsa, dişler gece boyunca şekere maruz kalır ve “biberon çürüğü” denen yaygın çürük oluşabilir.",
          },
          {
            h: "Erken Yaşta İlk Muayene",
            p: [
              "İlk dişin çıkmasından sonra, en geç bir yaşına kadar çocuğunuzu diş hekimine götürmenizi öneririz. Böylece çocuk ortamı tanır ve korku gelişmez. İlk ziyaretin amacı tedavi değil, tanışmaktır.",
              "Düzenli kontroller çürüğü ağrı yapmadan yakalamaya, çene ve diş gelişimini izlemeye olanak tanır. Hekim, gerekirse fissür örtücü ve florür vernik gibi koruyucu uygulamalarla çürük riskini azaltır. Korku konusunda kendi deneyimlerinizi çocuğa aktarmamaya özen gösterin; “acıtmaz” gibi sözler yerine “bakacağız, sayacağız” gibi nötr ifadeler kullanın.",
            ],
          },
          {
            h: "Zararlı Alışkanlıklara Erken Müdahale",
            p: [
              "Parmak emme, uzun süreli emzik veya biberon kullanımı ve ağızdan nefes alma, diş ve çene gelişimini etkileyebilir. Üç dört yaşından sonra devam eden emzik veya parmak emme alışkanlığı, dişlerin çapraşık veya önde çıkmasına yol açabilir.",
              "Bu alışkanlıkları cezalandırarak değil, olumlu pekiştirmeyle bırakmaya çalışın. Çocuğunuzun diş sıkıyor, gıcırdatıyor ya da ağzı açık uyuyor olması, bir hekim değerlendirmesi gerektiren işaretlerdir.",
            ],
          },
          {
            h: "Süt Dişleri Düşene Kadar Önemlidir",
            p: [
              "“Nasıl olsa düşecek” düşüncesiyle süt dişi çürüklerini tedavi ettirmemek yaygın bir hatadır. Süt azı dişleri on iki yaşına kadar ağızda kalabilir ve erken kaybedilirse komşu dişler boşluğa kayar, kalıcı dişlere yer kalmaz.",
              "Süt dişlerinde ağrı, şişlik veya renk değişikliği fark ederseniz beklemeden muayene ettirin. Kalıcı dişler çıkmaya başladığında (yaklaşık altı yaşından itibaren) özellikle ilk büyük azıları temiz tutmaya ve fissür örtücü hakkında bilgi almaya dikkat edin.",
            ],
          },
          {
            h: "Sonuç",
            p: [
              "Çocuklarda ağız sağlığı, evde kazanılan küçük alışkanlıklarla ve düzenli hekim kontrolüyle şekillenir. Fırçalamayı eğlenceli tutmak, şekeri sınırlamak ve erken yaşta hekimle tanıştırmak, çocuğunuzun ömür boyu sağlıklı bir gülümsemeye sahip olmasına yardımcı olur. Çocuğunuz için muayene randevusu almak isterseniz bize ulaşabilirsiniz.",
            ],
          },
        ],
      },
      en: {
        alt: ["A smile made of toothpaste", "Silicone toothbrushes for children", "Bamboo toothbrush and toothpaste"],
        title: "5 Tips for Children's Dental Health",
        excerpt: "Healthy smiles start with habits formed at a young age...",
        intro:
          "Oral care habits formed in childhood last a lifetime. Baby teeth matter as much as permanent ones: they protect chewing, speech and the space for the permanent teeth. Decay in baby teeth can cause pain, infection and permanent teeth coming in crooked. Here are 5 practical tips families can easily put into practice.",
        sections: [
          {
            h: "Turn Brushing into a Game",
            p: [
              "Brush together with your child and aim for a full two minutes. Choose a soft brush with a small head that suits their age. A song, a sand timer or a timer on your phone makes the time fun.",
              "Letting your child pick their own brush and toothpaste increases their willingness. However, do not leave brushing entirely to the child until about seven or eight, because hand skills are not yet developed enough; a parent should supervise or finish the job. Finish the night-time brushing yourself in particular.",
              "Fluoride is one of the most effective protections against decay. It is generally recommended to use a smear of fluoride toothpaste, about the size of a grain of rice, from the first teeth, and a pea-sized amount after age three. Make sure your child spits out rather than swallows the toothpaste, and avoid rinsing with lots of water; fluoride works better when it stays in the mouth for a while.",
              "Ask your dentist which fluoride level suits your child, based on their age and decay risk.",
            ],
          },
          {
            h: "Limit Sugary Snacks",
            p: [
              "Sugary snacks spread across the day increase the risk of decay. Frequency matters more than quantity: a sweet drink sipped all day keeps the teeth under constant acid attack.",
            ],
            list: ["Water instead of juice", "Fruit or cheese instead of sweets", "No sugary drinks before bed"],
            after: "Do not sweeten bottles or pacifiers with honey, molasses or jam. If a child falls asleep with milk or a sugary drink, the teeth are exposed to sugar all night and the common “bottle decay” can develop.",
          },
          {
            h: "The First Visit at an Early Age",
            p: [
              "We recommend taking your child to the dentist after the first tooth comes through, and by their first birthday at the latest. This way the child gets used to the place and no fear develops. The goal of the first visit is not treatment but getting to know each other.",
              "Regular check-ups let decay be caught before it hurts and let the dentist monitor jaw and tooth development. If needed, preventive measures such as fissure sealants and fluoride varnish reduce the risk of decay. Try not to pass your own fears on to your child; instead of “it won't hurt”, use neutral words like “we will take a look and count your teeth”.",
            ],
          },
          {
            h: "Step In Early on Harmful Habits",
            p: [
              "Thumb sucking, long-term use of a pacifier or bottle, and mouth breathing can affect tooth and jaw development. A pacifier or thumb-sucking habit that continues beyond age three or four can lead to crooked or protruding teeth.",
              "Try to drop these habits through positive reinforcement, not punishment. If your child clenches or grinds their teeth, or sleeps with their mouth open, these are signs that call for a dentist's assessment.",
            ],
          },
          {
            h: "Baby Teeth Matter Until They Fall Out",
            p: [
              "Skipping treatment of baby-tooth decay because “they will fall out anyway” is a common mistake. Baby molars can stay in the mouth until about age twelve, and if lost early, neighbouring teeth drift into the gap and the permanent teeth have no room.",
              "If you notice pain, swelling or discolouration in a baby tooth, have it examined without waiting. When permanent teeth start to come in (from about age six), pay particular attention to keeping the first big molars clean and ask about fissure sealants.",
            ],
          },
          {
            h: "Conclusion",
            p: [
              "Children's oral health is shaped by small habits at home and regular dental check-ups. Keeping brushing fun, limiting sugar and introducing your child to the dentist early help them keep a healthy smile for life. If you would like to book an appointment for your child, you can get in touch with us.",
            ],
          },
        ],
      },
      de: {
        alt: ["Lächeln aus Zahnpasta", "Silikon-Zahnbürsten für Kinder", "Bambus-Zahnbürste und Zahnpasta"],
        title: "5 Tipps für gesunde Kinderzähne",
        excerpt: "Ein gesundes Lächeln beginnt mit Gewohnheiten im frühen Alter...",
        intro:
          "Mundpflegegewohnheiten, die in der Kindheit entstehen, begleiten uns ein Leben lang. Milchzähne sind genauso wichtig wie bleibende Zähne: Sie sichern das Kauen, das Sprechen und den Platz für die bleibenden Zähne. Karies an Milchzähnen kann Schmerzen, Entzündungen und schiefe bleibende Zähne verursachen. Hier sind 5 praktische Tipps, die Familien leicht umsetzen können.",
        sections: [
          {
            h: "Machen Sie das Zähneputzen zum Spiel",
            p: [
              "Putzen Sie gemeinsam mit Ihrem Kind und versuchen Sie, volle zwei Minuten zu erreichen. Wählen Sie eine weiche Bürste mit kleinem Kopf, die zum Alter passt. Ein Lied, eine Sanduhr oder ein Timer am Handy machen die Zeit unterhaltsam.",
              "Wenn Ihr Kind Bürste und Zahnpasta selbst aussuchen darf, steigt die Motivation. Überlassen Sie das Putzen aber bis etwa sieben oder acht Jahre nicht ganz dem Kind, weil die Feinmotorik noch nicht ausreicht; Eltern sollten kontrollieren oder nachputzen. Besonders das abendliche Putzen sollten Sie selbst abschließen.",
              "Fluorid gehört zu den wirksamsten Schutzmaßnahmen gegen Karies. Allgemein empfohlen wird ab dem ersten Zahn ein reiskorngroßer Klecks fluoridhaltiger Zahnpasta und ab dem dritten Lebensjahr eine erbsengroße Menge. Achten Sie darauf, dass Ihr Kind die Zahnpasta ausspuckt statt schluckt, und spülen Sie nicht mit viel Wasser nach; Fluorid wirkt besser, wenn es eine Weile im Mund bleibt.",
              "Fragen Sie Ihren Zahnarzt, welche Fluoridmenge für Ihr Kind passt, abhängig von Alter und Kariesrisiko.",
            ],
          },
          {
            h: "Zuckerhaltige Snacks begrenzen",
            p: [
              "Über den Tag verteilte süße Snacks erhöhen das Kariesrisiko. Wichtiger als die Menge ist die Häufigkeit: Ein gesüßtes Getränk, das den ganzen Tag in kleinen Schlucken getrunken wird, setzt die Zähne dauerhaft Säure aus.",
            ],
            list: ["Wasser statt Fruchtsaft", "Obst oder Käse statt Süßigkeiten", "Keine gezuckerten Getränke vor dem Schlafen"],
            after: "Süßen Sie Flaschen oder Schnuller nicht mit Honig, Sirup oder Marmelade. Schläft ein Kind mit Milch oder einem gesüßten Getränk ein, sind die Zähne die ganze Nacht Zucker ausgesetzt, und es kann die häufige „Flaschenkaries“ entstehen.",
          },
          {
            h: "Der erste Besuch im frühen Alter",
            p: [
              "Wir empfehlen, Ihr Kind nach dem Durchbruch des ersten Zahns, spätestens aber mit einem Jahr, zum Zahnarzt zu bringen. So gewöhnt es sich an die Umgebung und es entsteht keine Angst. Ziel des ersten Besuchs ist nicht die Behandlung, sondern das Kennenlernen.",
              "Regelmäßige Kontrollen ermöglichen es, Karies zu entdecken, bevor sie wehtut, und die Kiefer- und Zahnentwicklung zu beobachten. Bei Bedarf senken Vorsorgemaßnahmen wie Fissurenversiegelung und Fluoridlack das Kariesrisiko. Geben Sie Ihre eigenen Ängste nicht an Ihr Kind weiter; sagen Sie statt „es tut nicht weh“ lieber neutrale Sätze wie „wir schauen und zählen deine Zähne“.",
            ],
          },
          {
            h: "Schädliche Gewohnheiten früh angehen",
            p: [
              "Daumenlutschen, langer Gebrauch von Schnuller oder Flasche und Mundatmung können die Zahn- und Kieferentwicklung beeinflussen. Ein Schnuller- oder Daumenlutschen, das über das dritte oder vierte Lebensjahr hinaus anhält, kann zu schiefen oder vorstehenden Zähnen führen.",
              "Versuchen Sie, diese Gewohnheiten durch positive Verstärkung statt durch Strafe abzulegen. Wenn Ihr Kind mit den Zähnen knirscht oder presst oder mit offenem Mund schläft, sollte das zahnärztlich abgeklärt werden.",
            ],
          },
          {
            h: "Milchzähne sind wichtig, bis sie ausfallen",
            p: [
              "Karies an Milchzähnen nicht behandeln zu lassen, weil sie „ja ohnehin ausfallen“, ist ein häufiger Fehler. Milchbackenzähne bleiben bis etwa zwölf Jahre im Mund, und gehen sie zu früh verloren, wandern Nachbarzähne in die Lücke, sodass für die bleibenden Zähne kein Platz bleibt.",
              "Bemerken Sie Schmerzen, Schwellung oder Verfärbung an einem Milchzahn, lassen Sie ihn ohne Warten untersuchen. Wenn die bleibenden Zähne durchbrechen (ab etwa sechs Jahren), achten Sie besonders darauf, die ersten großen Backenzähne sauber zu halten, und fragen Sie nach Fissurenversiegelung.",
            ],
          },
          {
            h: "Fazit",
            p: [
              "Die Mundgesundheit von Kindern wird durch kleine Gewohnheiten zu Hause und regelmäßige Zahnarztkontrollen geprägt. Wenn Sie das Putzen unterhaltsam halten, Zucker begrenzen und Ihr Kind früh dem Zahnarzt vorstellen, helfen Sie ihm, ein Leben lang ein gesundes Lächeln zu behalten. Wenn Sie einen Termin für Ihr Kind vereinbaren möchten, können Sie uns kontaktieren.",
            ],
          },
        ],
      },
    } satisfies Localized<Post>,
  },
];

export type BlogPost = (typeof posts)[number];
