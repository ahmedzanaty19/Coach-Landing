import { Card } from "@/components/ui/card";
import { Headphones, FileText, ExternalLink, Play, Image } from "lucide-react";
import { Separator } from "@/components/ui/separator";

function YouTubeEmbed({ videoId, title, index }: { videoId: string; title: string; index: number }) {
  return (
    <div className="animate-fade-in-up opacity-0" style={{ animationDelay: `${index * 0.15}s` }}>
      <Card className="overflow-hidden rounded-2xl avoid-break shadow-sm" data-testid={`video-${videoId}`}>
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>
      </Card>
      <div className="hidden print:flex items-center gap-2 mt-3 text-muted-foreground">
        <Play className="w-4 h-4" />
        <span>https://youtu.be/{videoId}</span>
      </div>
    </div>
  );
}

function ResourceLink({
  href,
  icon: Icon,
  title,
  description,
  testId,
  animationDelay,
}: {
  href: string;
  icon: typeof Headphones;
  title: string;
  description: string;
  testId: string;
  animationDelay: number;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block animate-fade-in-up opacity-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      style={{ animationDelay: `${animationDelay}s` }}
      data-testid={testId}
    >
      <Card className="p-8 md:p-10 rounded-2xl transition-all duration-300 hover-elevate active-elevate-2 cursor-pointer group avoid-break bg-card/50 border-border/50">
        <div className="flex items-center gap-5">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-foreground mb-2" style={{ lineHeight: '1.9' }}>{title}</h3>
            <p className="text-muted-foreground text-base" style={{ lineHeight: '1.9' }}>{description}</p>
          </div>
          <div className="flex-shrink-0">
            <ExternalLink className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>
      </Card>
    </a>
  );
}

function AudioPlayerCard({
  src,
  title,
  description,
  animationDelay,
}: {
  src: string;
  title: string;
  description: string;
  animationDelay: number;
}) {
  return (
    <div
      className="block animate-fade-in-up opacity-0 rounded-2xl"
      style={{ animationDelay: `${animationDelay}s` }}
    >
      <Card className="p-8 md:p-10 rounded-2xl bg-card/50 border-border/50 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Headphones className="w-7 h-7 text-primary" />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
            <p className="text-muted-foreground text-base mb-4">{description}</p>

            {}
            <audio controls className="w-full" key={src}>
              <source src={src} type="audio/mpeg" />
              المتصفح لا يدعم تشغيل الملفات الصوتية.
            </audio>
          </div>

          <div className="flex-shrink-0">
            <Play className="w-6 h-6 text-muted-foreground" />
          </div>
        </div>
      </Card>
    </div>
  );
}


function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-8 md:py-12">
      <div className="w-16 h-px bg-border/60" />
      <div className="mx-4 w-2 h-2 rounded-full bg-primary/20" />
      <div className="w-16 h-px bg-border/60" />
    </div>
  );
}

export default function Landing() {
  const videos = [
    { id: "bBDqFTqLmdA", title: "الفيديو الأول" },
    { id: "8l7MIrQulog", title: "الفيديو الثاني" },
    { id: "imtxbMP7dVE", title: "الفيديو الثالث" },
    { id: "EPDZuIMaW-g", title: "الفيديو الرابع" },
    { id: "GgWA09UIabA", title: "الفيديو الخامس" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <div className="max-w-[960px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <header className="text-center py-20 md:py-28 mb-16 md:mb-24 animate-fade-in-up">
          <div className="relative px-4 md:px-8">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-primary/3 to-transparent rounded-3xl -z-10" />
            <h1
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground px-2 md:px-6"
              style={{ lineHeight: '2.1' }}
              data-testid="text-intro"
            >
              التمهيد لمشاركة الماستر كوتش عبدالكريم الخليفي، في ورشة العمل "ثلاثية التغيير الحتمي" أثناء انعقاد المنتدى العربي الخامس للكوتشنج في جامعة الملك سعود بالرياض في الفترة
<br />
             من 15 - 17 يناير 2026
            </h1>
          </div>
        </header>

        <main>
          <section aria-label="مقاطع الفيديو" className="bg-muted/30 rounded-3xl p-8 md:p-12 lg:p-16 mb-16 md:mb-24">
            <div className="space-y-16 md:space-y-20">
              {videos.map((video, index) => (
                <div key={video.id}>
                  <p 
                    className="text-xl md:text-2xl font-semibold text-foreground mb-6 animate-fade-in-up opacity-0" 
                    style={{ animationDelay: `${index * 0.15}s`, lineHeight: '1.9' }}
                    data-testid={`text-video-label-${index + 1}`}
                  >
                    الفيديو {index + 1 === 1 ? "الأول" : index + 1 === 2 ? "الثاني" : index + 1 === 3 ? "الثالث" : index + 1 === 4 ? "الرابع" : "الخامس"}
                  </p>
                  <YouTubeEmbed videoId={video.id} title={video.title} index={index} />
                  {index < videos.length - 1 && (
                    <div className="pt-16 md:pt-20">
                      <Separator className="bg-border/40" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <SectionDivider />

          <section aria-label="الموارد" className="space-y-8 pt-8">
            <h2 
              className="text-2xl md:text-3xl font-semibold text-foreground text-center mb-12 animate-fade-in-up opacity-0"
              style={{ animationDelay: '0.4s', lineHeight: '1.9' }}
            >
              الموارد والملفات
            </h2>
            
            <AudioPlayerCard
              src="/audio/audio2.mp3"
              title="صراع الكوتش ضد الآلة بلغة الألوان"
              description="استمع إلى الملف الصوتي"
              animationDelay={0.5}
            />

            <AudioPlayerCard
              src="/audio/audio1.mp3"
              title="هندسة الوعي سايس_55 بين المنطق والطاقة"
              description="استمع إلى الملف الصوتي"
              animationDelay={0.55}
            />
            

            <ResourceLink
              href="https://drive.google.com/drive/folders/1tkjogmU7iKazvxKIX_Z6D1wylylBrpiu?usp=sharing"
              icon={FileText}
              title="المنتدى العربي للكوتشنج"
              description=""
              testId="link-presentation"
              animationDelay={0.65}
            />

            <ResourceLink
              href="https://drive.google.com/file/d/1eP8KMtdJko2T0moc-ZXZ4ruy2eFDR3ft/view?usp=drive_link"
              icon={FileText}
              title="نموذج العميل بين الشخصيات"
              description=""
              testId="link-presentation"
              animationDelay={0.65}
            />

            <ResourceLink
              href="https://drive.google.com/file/d/1xnxTxwycGRAvyqoTvOHnFX6REN_97Gd0/view?usp=drive_link"
              icon={Image}
              title="المنظومات الثلاث"
              description=""
              testId="link-presentation"
              animationDelay={0.65}
            />
            
          </section>
        </main>
        
        <footer className="mt-24 md:mt-32 pt-12 border-t border-border/30 text-center">
          <p className="text-muted-foreground text-sm" style={{ lineHeight: '1.9' }}>
            المنتدى العربي الخامس للكوتشنج - جامعة الملك سعود، الرياض
          </p>
        </footer>
      </div>
    </div>
  );
}