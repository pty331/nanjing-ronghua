import { useEffect, useState, type KeyboardEvent } from "react";

const craftSteps = [
  {
    number: "壹",
    title: "炼丝染色",
    text: "精选天然桑蚕丝，脱胶炼熟，使生丝蓬松柔软，再按作品设色染制、晾晒。炼煮时长与染色火候，全凭手艺人的经验把控。",
    detail: "炼丝定其质，染色赋其韵",
  },
  {
    number: "贰",
    title: "披绒整平",
    text: "将染好的蚕丝反复梳理打散，去除结块与杂毛，均匀铺成厚薄一致、蓬松度适宜的绒层，为制作绒条打好基础。",
    detail: "丝缕分明，疏密均匀",
  },
  {
    number: "叁",
    title: "勾条成型",
    text: "以纤细黄铜丝为骨，将绒丝紧密缠绕其上，再用专用工具匀速搓捻，制成紧实顺滑、粗细均匀的绒条。",
    detail: "丝为肌理，铜为筋骨",
  },
  {
    number: "肆",
    title: "打尖塑形",
    text: "依照纹样用剪刀修剪绒条，塑出花瓣、叶片、鸟羽与瑞兽等轮廓。无模具可依，考验审美与手上功夫。",
    detail: "一剪一形，毫厘见功",
  },
  {
    number: "伍",
    title: "传花组装",
    text: "又称“攒花”。将零散部件逐一拼接、固定并调整姿态，小到花朵俯仰，大到凤鸟展翅，都反复斟酌。",
    detail: "攒零为整，传形聚神",
  },
  {
    number: "陆",
    title: "收尾装配",
    text: "按使用场景装配簪杆、别针等配件，辅以珍珠、料器或金属花片，最后整理定型，一件绒花方告完成。",
    detail: "簪花成器，荣华相生",
  },
];

const modernStories = [
  {
    mark: "映",
    field: "影视",
    title: "荧幕之上，重现古典风华",
    text: "绒花以温润的东方美感成为国风影视的重要美学载体。梧翊凰等南京绒花品牌曾为《玉楼春》等剧集打造凤鸟、菊花等经典发饰，让传统形制随镜头走入大众视野。",
  },
  {
    mark: "潮",
    field: "潮玩",
    title: "潮趣联名，碰撞年轻活力",
    text: "传统绒花与潮流玩具结合，以更轻盈的方式触达年轻群体。MEGA ROYAL MOLLY“漫缦花落·绒”将柔美花卉元素融入当代潮玩造型，成为非遗破圈的鲜活尝试。",
  },
  {
    mark: "尚",
    field: "时尚",
    title: "秀场内外，演绎东方美学",
    text: "从 Dior Men 2024 春夏系列的绒花头饰，到赵树宪团队与设计师张雷为爱马仕打造的绒花橱窗，古老丝绒技艺不断跨越饰物与艺术装置的边界。",
  },
  {
    mark: "茶",
    field: "餐饮",
    title: "茶饮联动，融入日常烟火",
    text: "霸王茶姬江苏限定“万象碧螺”系列，将绒花的雅致美学融入产品视觉，以江南园林为场景，让人们在日常消费中感知非遗工艺的魅力。",
  },
  {
    mark: "游",
    field: "游戏",
    title: "数字赋能，虚拟世界传芳",
    text: "《无限暖暖》与南京绒花传承人李璐合作，以绒花工艺为灵感打造“小猫灵”等饰件，在数字世界还原蓬松柔润的质感，也让年轻玩家了解其工艺与文化。",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCraftStep, setActiveCraftStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const selectedCraftStep = craftSteps[activeCraftStep];

  const selectCraftStepFromKeyboard = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? craftSteps.length - 1
          : event.key === "ArrowRight"
            ? (index + 1) % craftSteps.length
            : (index - 1 + craftSteps.length) % craftSteps.length;

    setActiveCraftStep(nextIndex);
    document.getElementById(`craft-tab-${nextIndex}`)?.focus();
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="南京绒花首页" onClick={closeMenu}>
          <span className="brand-seal">绒</span>
          <span>
            <strong>南京绒花</strong>
            <small>NANJING VELVET FLOWER</small>
          </span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-label="打开导航"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="主导航">
          <a href="#about" onClick={closeMenu}>绒花初识</a>
          <a href="#craft" onClick={closeMenu}>制作工序</a>
          <a href="#today" onClick={closeMenu}>鲜活今天</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="南京绒花宣传首屏">
        <div className="hero-shade" />
        <div className="hero-ornament" aria-hidden="true">
          <span>金</span><span>陵</span><span>绒</span><span>韵</span>
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">金陵匠艺 · 千年荣华</p>
          <h1>南京绒花</h1>
          <p className="hero-subtitle">国家级非物质文化遗产</p>
          <a className="primary-button" href="#about">
            探寻非遗之美 <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="hero-side-note">以柔丝为骨 · 绾四时成花</p>
      </section>

      <section className="section intro-section" id="about">
        <div className="section-heading reveal">
          <p className="kicker">壹 · 绒花初识</p>
          <h2>什么是绒花</h2>
          <span className="heading-rule" />
        </div>

        <div className="intro-grid">
          <div className="intro-copy reveal">
            <p className="lead">
              绒花，是中国传统手工绒制工艺的经典门类。它以天然桑蚕丝为核心原料，
              经脱胶、染色、塑形等多道纯手工工序，制成花鸟、瑞兽与蔬果等吉祥造型。
            </p>
            <p>
              因“绒花”与“荣华”谐音，自古便承载着富贵吉祥、顺遂安康的美好祈愿。
              其历史可追溯至唐代，至明清臻于鼎盛：上至宫廷后妃的冠冕配饰，下至民间婚嫁节庆的簪花装点，都曾有它温柔而华美的身影。
            </p>
            <p>
              南京绒花以色调柔润、造型灵动、做工精细著称。明清时期曾作为贡品进入宫廷，
              民间则以秦淮河畔花市为盛，街巷花铺林立，簪花赏绒成为金陵烟火与雅韵交织的独特城市印记。
            </p>
            <aside className="meaning-card">
              <span>荣华之意</span>
              <strong>一枝绒花，寄一份顺遂安康</strong>
            </aside>
          </div>

          <div className="intro-visual reveal">
            <figure className="image-frame image-frame-tall">
              <img
                src={`${import.meta.env.BASE_URL}images/ronghua-finished.webp`}
                alt="豆沙红与象牙白相间的南京绒花成品"
              />
            </figure>
            <div className="vertical-caption" aria-hidden="true">
              <span>桑蚕丝</span>
              <i />
              <span>手工造物</span>
            </div>
          </div>
        </div>

        <div className="heritage-strip reveal" id="inheritance">
          <p className="strip-label">守艺 · 新生</p>
          <div>
            <h3>一代代手艺人，续写一朵花的生命</h3>
            <p>
              国家级非遗代表性传承人赵树宪深耕绒花工艺数十载，完整保存传统制作技艺并复原经典形制；
              以李璐为代表的青年传承人则在坚守传统技法的基础上，探索绒花的当代表达，让老工艺拥有新的时代温度。
            </p>
          </div>
        </div>
      </section>

      <section className="section craft-section" id="craft">
        <div className="craft-backdrop" aria-hidden="true">工</div>
        <div className="section-heading light reveal">
          <p className="kicker">贰 · 匠心六序</p>
          <h2>怎么制作绒花</h2>
          <span className="heading-rule" />
          <p className="section-intro">
            无模具可依，全凭经验与手感。一件绒花往往历经数道乃至数十道工序，
            才能从一缕蚕丝，长成一朵永不凋零的花。
          </p>
        </div>

        <div className="craft-navigator reveal">
          <div className="craft-tabs-shell">
            <div className="craft-tabs" role="tablist" aria-label="南京绒花六道制作工序">
              {craftSteps.map((step, index) => (
                <button
                  className={activeCraftStep === index ? "craft-tab is-active" : "craft-tab"}
                  id={`craft-tab-${index}`}
                  key={step.title}
                  type="button"
                  role="tab"
                  aria-selected={activeCraftStep === index}
                  aria-controls="craft-step-panel"
                  tabIndex={activeCraftStep === index ? 0 : -1}
                  onClick={() => setActiveCraftStep(index)}
                  onKeyDown={(event) => selectCraftStepFromKeyboard(event, index)}
                >
                  <span>{step.number}</span>
                  <strong>{step.title}</strong>
                </button>
              ))}
            </div>
          </div>

          <div
            className="craft-panel"
            id="craft-step-panel"
            role="tabpanel"
            aria-labelledby={`craft-tab-${activeCraftStep}`}
            tabIndex={0}
          >
            <div className="craft-panel-copy" key={`copy-${activeCraftStep}`}>
              <p className="craft-step-count">
                <span>{String(activeCraftStep + 1).padStart(2, "0")}</span>
                <i />
                {String(craftSteps.length).padStart(2, "0")}
              </p>
              <p className="craft-step-number">{selectedCraftStep.number}</p>
              <p className="craft-step-detail">{selectedCraftStep.detail}</p>
              <h3>{selectedCraftStep.title}</h3>
              <p>{selectedCraftStep.text}</p>
              <div className="craft-panel-controls" aria-label="切换工序">
                <button
                  type="button"
                  onClick={() =>
                    setActiveCraftStep(
                      (activeCraftStep - 1 + craftSteps.length) % craftSteps.length,
                    )
                  }
                  aria-label="查看上一步工序"
                >
                  ← 上一步
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCraftStep((activeCraftStep + 1) % craftSteps.length)}
                  aria-label="查看下一步工序"
                >
                  下一步 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section today-section" id="today">
        <div className="section-heading reveal">
          <p className="kicker">叁 · 古艺新生</p>
          <h2>绒花鲜活的今天</h2>
          <span className="heading-rule" />
          <p className="section-intro">
            步入当代，南京绒花早已跳出传统头饰的单一身份，在影视、潮玩、时尚、
            餐饮与游戏中焕发新貌，让古老工艺重新走入大众生活。
          </p>
        </div>

        <div className="today-visual reveal">
          <div>
            <p className="image-overline">TRADITION, REIMAGINED</p>
            <h3>传统不是过去式<br />而是正在发生的生活</h3>
          </div>
          <figure className="image-frame">
            <img
              src={`${import.meta.env.BASE_URL}images/ronghua-modern.webp`}
              alt="南京绒花以发簪、胸针和艺术陈列融入当代生活"
            />
          </figure>
        </div>

        <div className="stories-grid">
          {modernStories.map((story) => (
            <article className="story-card reveal" key={story.field}>
              <div className="story-mark" aria-hidden="true">{story.mark}</div>
              <p className="story-field">{story.field}领域</p>
              <h3>{story.title}</h3>
              <p>{story.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <div className="closing-flower" aria-hidden="true">✤</div>
        <p>从一缕蚕丝，到一城荣华</p>
        <h2>愿这朵永不凋零的花，<br />继续绽放于时代之间。</h2>
        <a className="outline-button" href="#top">重游金陵绒韵 ↑</a>
      </section>

      <footer>
        <div>
          <p className="footer-title">绒绾金陵韵，非遗焕新生</p>
          <p>以绒为花，传承千年</p>
        </div>
        <p>东南大学云间拾绒社会实践小队制作</p>
      </footer>
    </main>
  );
}
