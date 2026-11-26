import { useState } from 'react'
import sliderCookedImage from './assets/slider-cooked.jpg'
import { blogArticles, blogCategories } from './blogData'

const POSTS_PER_PAGE = 5

const FLAVOR_OPTIONS = [
  'Gà ta & bí đỏ',
  'Cá hồi & rau xanh',
  'Bò & khoai lang',
  'Gà tây & cà rốt',
]

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M16.5 16.5L21 21" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function BlogCatMascot() {
  return (
    <svg viewBox="0 0 110 68" className="blog-cat-mascot" aria-hidden="true">
      <path
        d="M22 46c-8-2-12-9-9-16 2-5 8-6 11-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M25 52c0-14 11-22 28-22h11l5-13 9 8h8l9-8 4 13c4 4 6 10 5 16-1 6-6 10-14 10H32c-5 0-7-2-7-4Z"
        fill="#FFFFFF"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="76" cy="36" r="2.6" fill="currentColor" />
      <circle cx="88" cy="36" r="2.6" fill="currentColor" />
      <path
        d="M80 42c1.2 1.6 3.2 1.6 4.4 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M36 56v6M50 56v6M72 56v6M84 56v6"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function StarRow() {
  return (
    <div className="star-row" aria-label="Đánh giá 5 sao">
      {[0, 1, 2, 3, 4].map((star) => (
        <span className="star-box" key={star} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  )
}

function BlogSidebarCard({ zaloPhone, hotlineDisplay }) {
  const [age, setAge] = useState('1–7 tuổi')
  const [weight, setWeight] = useState('')
  const [flavor, setFlavor] = useState(FLAVOR_OPTIONS[0])
  const [copied, setCopied] = useState(false)

  const zaloUrl = `https://zalo.me/${zaloPhone}`

  const handleSubmit = async (event) => {
    event.preventDefault()
    const message = [
      'Chào Bếp Nhỏ, mình vừa đọc Blog và muốn nhờ tư vấn pate tươi cho bé mèo',
      `• Độ tuổi: ${age}`,
      weight.trim() ? `• Cân nặng: ${weight.trim()}` : null,
      `• Vị quan tâm: ${flavor}`,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }

    window.open(zaloUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <aside className="blog-sidebar" aria-label="Tư vấn khẩu phần nhanh">
      <div className="sidebar-calc-card">
        <h3>Tư vấn khẩu phần...</h3>

        <div className="sidebar-meal-preview">
          <img src={sliderCookedImage} alt="Bát pate tươi Bếp Nhỏ" />
          <div>
            <span>Pate tươi nấu mới mỗi mẻ</span>
            <strong>Giao lạnh trong ngày</strong>
            <small>Không chất bảo quản</small>
          </div>
        </div>

        <form className="sidebar-form" onSubmit={handleSubmit}>
          <label className="sidebar-field">
            <span>Độ tuổi bé mèo</span>
            <select
              value={age}
              onChange={(event) => {
                setAge(event.target.value)
                setCopied(false)
              }}
            >
              <option value="Dưới 1 tuổi">Mèo con (dưới 1 tuổi)</option>
              <option value="1–7 tuổi">Mèo trưởng thành (1–7 tuổi)</option>
              <option value="Trên 7 tuổi">Mèo lớn tuổi (trên 7 tuổi)</option>
            </select>
          </label>

          <label className="sidebar-field">
            <span>Cân nặng ước lượng</span>
            <input
              type="text"
              placeholder="Ví dụ: 3,5 kg"
              value={weight}
              onChange={(event) => {
                setWeight(event.target.value)
                setCopied(false)
              }}
            />
          </label>

          <label className="sidebar-field">
            <span>Vị bé thích thử</span>
            <select
              value={flavor}
              onChange={(event) => {
                setFlavor(event.target.value)
                setCopied(false)
              }}
            >
              {FLAVOR_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="btn btn-berry btn-full">
            {copied ? 'Đã copy · Mở Zalo ✓' : 'Copy & Nhắn Zalo ngay'}
          </button>
        </form>

        <div className="sidebar-trust">
          <StarRow />
          <p>
            <strong>4.9 / 5</strong> · Zalo hỗ trợ: {hotlineDisplay}
          </p>
        </div>
      </div>
    </aside>
  )
}

function ArticleRowCard({ article, onOpenArticle, onSelectCategory }) {
  return (
    <article className="blog-row-card">
      <a
        href={`/blog/${article.slug}`}
        className="blog-row-thumb"
        onClick={(event) => {
          event.preventDefault()
          onOpenArticle(article.slug)
        }}
      >
        <img src={article.image} alt={article.imageAlt} />
      </a>

      <div className="blog-row-body">
        <button
          type="button"
          className="blog-row-cat"
          onClick={() => onSelectCategory(article.category)}
        >
          {article.category}
        </button>

        <h3>
          <a
            href={`/blog/${article.slug}`}
            onClick={(event) => {
              event.preventDefault()
              onOpenArticle(article.slug)
            }}
          >
            {article.title}
          </a>
        </h3>

        <p>{article.excerpt}</p>

        <div className="blog-row-meta">
          <span>{article.date}</span>
          <span aria-hidden="true">•</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  )
}

function BlogPage({
  activeSlug,
  onOpenArticle,
  onBackToBlog,
  onGoToZalo,
  zaloPhone,
  hotlineDisplay,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [linkCopied, setLinkCopied] = useState(false)

  const currentArticle = activeSlug
    ? blogArticles.find((item) => item.slug === activeSlug)
    : null

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const filteredArticles = blogArticles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'Tất cả' || article.category === selectedCategory
    const matchesSearch =
      !normalizedQuery ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery) ||
      article.category.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesSearch
  })

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / POSTS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const paginatedArticles = filteredArticles.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  )

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
    if (activeSlug) {
      onBackToBlog()
    }
  }

  const handleCopyArticleLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setLinkCopied(true)
      setTimeout(() => setLinkCopied(false), 2500)
    } catch {
      setLinkCopied(false)
    }
  }

  const zaloUrl = `https://zalo.me/${zaloPhone}`

  // =========================================================
  // ARTICLE DETAIL VIEW (/blog/:slug)
  // =========================================================
  if (currentArticle) {
    const relatedArticles = blogArticles
      .filter((item) => item.slug !== currentArticle.slug)
      .sort((a, b) =>
        a.category === currentArticle.category && b.category !== currentArticle.category
          ? -1
          : 1,
      )
      .slice(0, 3)

    return (
      <div className="blog-page">
        <section className="blog-layout container blog-detail-layout">
          <div className="blog-main-col">
            <nav className="blog-breadcrumb" aria-label="Điều hướng bài viết">
              <a
                href="/blog"
                onClick={(event) => {
                  event.preventDefault()
                  onBackToBlog()
                }}
              >
                Blog Bếp Nhỏ
              </a>
              <span aria-hidden="true">›</span>
              <button
                type="button"
                onClick={() => handleCategoryChange(currentArticle.category)}
              >
                {currentArticle.category}
              </button>
            </nav>

            <header className="article-header">
              <h1>{currentArticle.title}</h1>
              <div className="article-meta-bar">
                <div className="blog-row-meta">
                  <span>{currentArticle.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{currentArticle.readTime}</span>
                </div>
                <button
                  type="button"
                  className="share-pill-btn"
                  onClick={handleCopyArticleLink}
                >
                  {linkCopied ? 'Đã sao chép link ✓' : 'Chia sẻ bài viết'}
                </button>
              </div>
            </header>

            <figure className="article-hero-figure">
              <img src={currentArticle.image} alt={currentArticle.imageAlt} />
              <figcaption>Cập nhật lần cuối: {currentArticle.updatedAt}</figcaption>
            </figure>

            <article className="article-richtext">
              <p className="article-lead">{currentArticle.excerpt}</p>

              {currentArticle.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {sec.list && (
                    <ul>
                      {sec.list.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>

            <div className="article-end-cta">
              <button
                type="button"
                className="btn btn-berry btn-lg"
                onClick={onGoToZalo}
              >
                Nhận tư vấn khẩu phần cho bé mèo →
              </button>
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={onBackToBlog}
              >
                ← Quay lại tất cả bài viết
              </button>
            </div>

            <hr className="article-divider" />

            <section className="related-section" aria-label="Bài viết liên quan">
              <h2>Bài viết liên quan</h2>
              <div className="blog-feed">
                {relatedArticles.map((article) => (
                  <ArticleRowCard
                    key={article.slug}
                    article={article}
                    onOpenArticle={onOpenArticle}
                    onSelectCategory={handleCategoryChange}
                  />
                ))}
              </div>
            </section>
          </div>

          <BlogSidebarCard zaloPhone={zaloPhone} hotlineDisplay={hotlineDisplay} />
        </section>

        <section className="section container">
          <div className="blog-zalo-banner">
            <div>
              <h2>Muốn nhận gợi ý khẩu phần riêng cho bé mèo nhà bạn?</h2>
              <p>Nhắn trực tiếp qua Zalo {hotlineDisplay} — Bếp Nhỏ hỗ trợ chọn vị miễn phí.</p>
            </div>
            <a
              className="btn btn-berry btn-lg"
              href={zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Nhắn Zalo Bếp Nhỏ →
            </a>
          </div>
        </section>
      </div>
    )
  }

  // =========================================================
  // BLOG LISTING VIEW (/blog)
  // =========================================================
  return (
    <div className="blog-page">
      {/* 1. BUTTER-YELLOW HERO BANNER + SEARCH */}
      <section className="blog-hero-wrap container">
        <div className="blog-hero">
          <BlogCatMascot />
          <h1>
            <span className="hl-white">Blog Bếp Nhỏ</span>
          </h1>
          <p className="blog-hero-sub">
            Cẩm nang dinh dưỡng, chăm sóc mèo kén ăn và bí quyết đổi sang bữa pate tươi mỗi ngày.
          </p>

          <div className="blog-search-box">
            <span className="blog-search-icon">
              <SearchIcon />
            </span>
            <label className="sr-only" htmlFor="blog-search-input">
              Tìm kiếm bài viết
            </label>
            <input
              id="blog-search-input"
              type="search"
              placeholder="Tìm kiếm bài viết (ví dụ: mèo con, kén ăn, bảo quản...)"
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value)
                setCurrentPage(1)
              }}
            />
          </div>
        </div>
      </section>

      {/* 2. POPULAR TOPICS — BLUSH-PINK PILLS */}
      <section className="blog-topics container" aria-label="Chủ đề phổ biến">
        <h2>Chủ đề phổ biến</h2>
        <div className="topic-pills" role="tablist" aria-label="Lọc bài viết theo chủ đề">
          {blogCategories.map((category) => {
            const isActive = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? 'topic-pill is-active' : 'topic-pill'}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            )
          })}
        </div>
      </section>

      {/* 3. TWO-COLUMN FEED + STICKY SIDEBAR */}
      <section className="blog-layout container">
        <div className="blog-main-col">
          {paginatedArticles.length === 0 ? (
            <div className="blog-empty">
              <h3>Chưa tìm thấy bài viết khớp từ khóa “{searchQuery}”</h3>
              <p>Thử xóa từ khóa hoặc xem lại toàn bộ các chủ đề chăm mèo nhé.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('Tất cả')
                  setCurrentPage(1)
                }}
              >
                Xem tất cả bài viết
              </button>
            </div>
          ) : (
            <div className="blog-feed">
              {paginatedArticles.map((article) => (
                <ArticleRowCard
                  key={article.slug}
                  article={article}
                  onOpenArticle={onOpenArticle}
                  onSelectCategory={handleCategoryChange}
                />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav className="blog-pagination" aria-label="Phân trang bài viết">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  className={pageNum === safePage ? 'page-btn is-active' : 'page-btn'}
                  aria-current={pageNum === safePage ? 'page' : undefined}
                  onClick={() => {
                    setCurrentPage(pageNum)
                    window.scrollTo({ top: 380, behavior: 'smooth' })
                  }}
                >
                  {pageNum}
                </button>
              ))}

              {safePage < totalPages && (
                <button
                  type="button"
                  className="page-next-btn"
                  onClick={() => {
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    window.scrollTo({ top: 380, behavior: 'smooth' })
                  }}
                >
                  Trang tiếp ›
                </button>
              )}
            </nav>
          )}
        </div>

        <BlogSidebarCard zaloPhone={zaloPhone} hotlineDisplay={hotlineDisplay} />
      </section>

      {/* 4. BOTTOM BUTTER-YELLOW BANNER */}
      <section className="section container">
        <div className="blog-zalo-banner">
          <div>
            <h2>Chưa biết chọn vị pate nào cho bé mèo nhà mình?</h2>
            <p>
              Nhắn nhanh qua Zalo {hotlineDisplay} để Bếp Nhỏ tư vấn khẩu phần theo độ tuổi &amp; cân nặng.
            </p>
          </div>
          <button type="button" className="btn btn-berry btn-lg" onClick={onGoToZalo}>
            Tư vấn khẩu phần qua Zalo →
          </button>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
