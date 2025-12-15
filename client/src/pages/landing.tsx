import { Card } from "@/components/ui/card";
import { Headphones, FileText, ExternalLink } from "lucide-react";

function YouTubeEmbed({ videoId, title }: { videoId: string; title: string }) {
  return (
    <Card className="overflow-hidden rounded-2xl" data-testid={`video-${videoId}`}>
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
  );
}

function ResourceLink({
  href,
  icon: Icon,
  title,
  description,
  testId,
}: {
  href: string;
  icon: typeof Headphones;
  title: string;
  description: string;
  testId: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
      data-testid={testId}
    >
      <Card className="p-6 md:p-8 rounded-xl transition-all duration-300 hover-elevate active-elevate-2 cursor-pointer group">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
            <p className="text-muted-foreground text-sm">{description}</p>
          </div>
          <div className="flex-shrink-0">
            <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
        </div>
      </Card>
    </a>
  );
}

export default function Landing() {
  const videos = [
    { id: "bBDqFTqLmdA", title: "الفيديو الأول" },
    { id: "8l7MIrQulog", title: "الفيديو الثاني" },
    { id: "imtxbMP7dVE", title: "الفيديو الثالث" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16">
        <header className="text-center py-16 md:py-20 mb-12 md:mb-16">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent rounded-3xl -z-10" />
            <h1
              className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-relaxed text-foreground px-4"
              data-testid="text-intro"
            >
              التمهيد لمشاركة الماستر كوتش عبدالكريم الخليفي، في ورشة العمل ثلاثية حتمية التغيير؛ الكوتشنج، الذكاء الاصطناعي والابتكار أثناء انعقاد المنتدى العربي الخامس للكوتشنج في جامعة الملك سعود بالرياض في الفترة من 15-17 يناير 2026
            </h1>
          </div>
        </header>

        <main className="space-y-12 md:space-y-16">
          <section aria-label="مقاطع الفيديو">
            <div className="space-y-12 md:space-y-16">
              {videos.map((video, index) => (
                <div key={video.id}>
                  <p className="text-lg md:text-xl font-semibold text-foreground mb-4" data-testid={`text-video-label-${index + 1}`}>
                    الفيديو {index + 1 === 1 ? "الأول" : index + 1 === 2 ? "الثاني" : "الثالث"}
                  </p>
                  <YouTubeEmbed videoId={video.id} title={video.title} />
                </div>
              ))}
            </div>
          </section>

          <section aria-label="الموارد" className="space-y-6">
            <ResourceLink
              href="https://drive.google.com/file/d/10Q72zx3qDDummeUzHxM8Ct6Pl_awc4_d/view?usp=sharing"
              icon={Headphones}
              title="الملف الصوتي"
              description="استمع إلى المحتوى الصوتي المرفق"
              testId="link-audio"
            />

            <ResourceLink
              href="https://drive.google.com/drive/folders/1tkjogmU7iKazvxKIX_Z6D1wylylBrpiu?usp=sharing"
              icon={FileText}
              title="ملف العرض التقديمي"
              description="اطلع على العرض التقديمي الخاص بورشة العمل"
              testId="link-presentation"
            />
          </section>
        </main>
      </div>
    </div>
  );
}
