export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f0e8]">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#0a0a0a]/90 backdrop-blur-md z-50 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🦉</span>
            <span className="text-lg font-medium tracking-wide">しくみラボ</span>
          </div>
          <a
            href="#contact"
            className="text-sm border border-[#f5f0e8]/30 px-5 py-2 rounded-full hover:bg-[#f5f0e8] hover:text-[#0a0a0a] transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-8">AI Workflow Design</p>
          <h1 className="font-[var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-8">
            We automate<br />
            your business<br />
            <span className="text-[#f5f0e8]/40">with AI.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#f5f0e8]/60 max-w-xl leading-relaxed">
            その業務、AIで仕組み化しませんか。<br />
            問い合わせ対応、データ入力、レポート作成。<br />
            毎月繰り返す作業を自動化し、月100時間の削減を実現します。
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">About</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-8">
            Strategy. Automation. Growth.
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <p className="text-[#f5f0e8]/60 text-lg leading-relaxed">
              しくみラボは、中小企業のAI導入を支援するコンサルティング会社です。
              「AIって難しそう」「何から始めればいいか分からない」——
              そんな企業に寄り添い、業務の仕組み化を実現します。
            </p>
            <p className="text-[#f5f0e8]/60 text-lg leading-relaxed">
              海外の最先端AI事例を日本のビジネスに落とし込み、
              チャットボット構築から業務自動化、データ分析まで一気通貫で対応。
              IT導入補助金の活用で、初期費用を大幅に軽減できます。
            </p>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { number: "100h", label: "月間の業務時間削減" },
              { number: "24/7", label: "AIによる自動対応" },
              { number: "450万", label: "IT補助金の最大支給額" },
            ].map((item, i) => (
              <div key={i}>
                <div className="font-[var(--font-playfair)] text-6xl md:text-7xl mb-4">{item.number}</div>
                <p className="text-[#f5f0e8]/40 text-sm tracking-wide">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Services</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-16">
            What we do.
          </h2>
          <div className="space-y-16">
            {[
              {
                num: "01",
                title: "AI Chatbot",
                titleJa: "AIチャットボット構築",
                desc: "LINE・Webサイトに24時間対応のAIチャットボットを導入。問い合わせ対応を自動化し、人件費を削減します。御社の業務内容を学習したAIが、正確に顧客対応を行います。",
                price: "50〜150万円",
              },
              {
                num: "02",
                title: "Workflow Automation",
                titleJa: "業務自動化",
                desc: "データ入力・レポート作成・メール対応など、繰り返し業務をAIで自動化。kintone・Salesforce・Google Workspaceなど既存ツールとの連携にも対応します。",
                price: "30〜100万円",
              },
              {
                num: "03",
                title: "Monthly Support",
                titleJa: "月額運用サポート",
                desc: "導入後の改善・チューニング・新機能追加を月額でサポート。AIの精度を継続的に向上させ、業務効率化の成果を最大化します。",
                price: "月10〜30万円",
              },
            ].map((item, i) => (
              <div key={i} className="grid md:grid-cols-[80px_1fr] gap-8 group">
                <span className="font-[var(--font-playfair)] text-2xl text-[#f5f0e8]/20">{item.num}</span>
                <div className="border-t border-white/10 pt-8">
                  <h3 className="font-[var(--font-playfair)] text-2xl md:text-3xl mb-2">{item.title}</h3>
                  <p className="text-[#f5f0e8]/40 text-sm mb-4">{item.titleJa}</p>
                  <p className="text-[#f5f0e8]/60 text-base leading-relaxed max-w-2xl mb-4">{item.desc}</p>
                  <p className="text-[#f5f0e8]/80 text-sm">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 pt-8 border-t border-white/5">
            <p className="text-[#f5f0e8]/40 text-sm">
              IT導入補助金を活用すれば、実質負担は1/3〜1/2に軽減できます。申請サポートも対応可能です。
            </p>
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Cases</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-16">
            Results we deliver.
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                industry: "Manufacturing",
                industryJa: "製造業",
                title: "見積作成の自動化で月40時間削減",
                desc: "過去の見積データをAIが学習。新規の見積依頼に対して自動でドラフトを生成。担当者は確認・修正だけで完了する仕組みに。",
              },
              {
                industry: "Healthcare",
                industryJa: "クリニック",
                title: "予約・問い合わせ対応を24時間化",
                desc: "LINEチャットボットで予約受付・よくある質問への回答を自動化。受付スタッフの電話対応が1日30件から5件に。患者満足度も向上。",
              },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 rounded-lg p-8 hover:border-white/20 transition-all duration-300">
                <p className="text-sm text-[#f5f0e8]/40 tracking-wide mb-1">{item.industry}</p>
                <p className="text-xs text-[#f5f0e8]/30 mb-6">{item.industryJa}</p>
                <h3 className="text-xl font-medium mb-4">{item.title}</h3>
                <p className="text-[#f5f0e8]/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insight */}
      <section id="media" className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Insight</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-16">
            Latest articles.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "中小企業がAI導入で失敗する3つのパターン", tag: "AI導入" },
              { title: "IT導入補助金2026、AI導入で最大450万円もらう方法", tag: "補助金" },
              { title: "ChatGPTを業務で使うための5つのステップ", tag: "Tips" },
            ].map((item, i) => (
              <a
                key={i}
                href="https://note.com/shikumilab_ai"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300"
              >
                <p className="text-xs text-[#f5f0e8]/30 tracking-wide mb-4">{item.tag}</p>
                <h3 className="text-base font-medium leading-relaxed group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-sm text-[#f5f0e8]/30 mt-4 group-hover:text-[#f5f0e8]/50 transition-colors">→ Read on note</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Contact</p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-6xl leading-tight mb-8">
            We&apos;d love to<br />work with you.
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg leading-relaxed max-w-xl mb-12">
            「うちでもAIは使えるの？」「何から始めればいい？」<br />
            まずはお気軽にご相談ください。<br />
            オンラインで30分、無料で業務診断いたします。
          </p>
          <a
            href="https://x.com/shikumilab_ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-[#f5f0e8]/30 px-8 py-4 rounded-full text-base hover:bg-[#f5f0e8] hover:text-[#0a0a0a] transition-all duration-300"
          >
            X（Twitter）でDMする →
          </a>
          <p className="mt-8 text-sm text-[#f5f0e8]/30">
            ※ 秘密厳守。営業のご連絡はいたしません。
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-xl">🦉</span>
            <span className="text-sm font-medium tracking-wide">しくみラボ</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-[#f5f0e8]/30">
            <a href="https://x.com/shikumilab_ai" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e8]/60 transition-colors">X</a>
            <a href="https://note.com/shikumilab_ai" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e8]/60 transition-colors">note</a>
          </div>
          <p className="text-xs text-[#f5f0e8]/20">&copy; 2026 しくみラボ</p>
        </div>
      </footer>
    </div>
  );
}
