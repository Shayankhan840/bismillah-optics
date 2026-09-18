import { useState } from "react";
import {
  Search,
  Filter,
  Heart,
  Eye,
  ShoppingBag,
  Sparkles,
  SlidersHorizontal,
  Check,
  Star
} from "lucide-react";
import { productsData, frameCategories } from "../data/products";

export default function ProductCatalog({
  onSelectProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist = [],
  storeInfo
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedShape, setSelectedShape] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedCardColors, setSelectedCardColors] = useState({});

  const shapes = ["all", "Aviator", "Wayfarer", "Round", "Cat-Eye", "Geometric", "Square", "Rectangle"];

  const handleColorChange = (productId, colorObj) => {
    setSelectedCardColors((prev) => ({
      ...prev,
      [productId]: colorObj
    }));
  };

  // Filter products
  const filteredProducts = productsData
    .filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchShape = selectedShape === "all" || p.shape.toLowerCase() === selectedShape.toLowerCase();
      const matchQuery =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.shape.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchShape && matchQuery;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0; // featured default
    });

  return (
    <section id="catalog" className="section-wrapper">
      <div className="container">
        {/* Header */}
        <div className="section-heading-group">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Curated Optical Boutique</span>
          </div>
          <h2 className="section-title">
            Signature <span className="text-gradient-gold">Eyewear Collections</span>
          </h2>
          <p className="section-subtitle">
            Handpicked Italian acetates, aerospace beta-titanium, and high-performance blue light blocking
            lenses crafted for discerning elegance and all-day vision comfort.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            marginBottom: "36px"
          }}
        >
          {/* Top category tabs */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              overflowX: "auto",
              paddingBottom: "8px",
              scrollbarWidth: "none"
            }}
          >
            {frameCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  background: activeCategory === cat.id ? "linear-gradient(135deg, #f59e0b, #d97706)" : "var(--bg-glass-card)",
                  color: activeCategory === cat.id ? "#000000" : "var(--text-secondary)",
                  border: activeCategory === cat.id ? "1px solid var(--accent-gold)" : "1px solid var(--border-glass)",
                  boxShadow: activeCategory === cat.id ? "0 4px 15px rgba(245, 158, 11, 0.35)" : "none",
                  transition: "all 0.25s ease"
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Secondary Controls: Search & Shape & Sort */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "14px",
              alignItems: "center",
              justifyContent: "space-between"
            }}
          >
            {/* Search input */}
            <div style={{ position: "relative", flex: "1 1 280px", maxWidth: "420px" }}>
              <Search
                size={18}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)"
                }}
              />
              <input
                type="text"
                placeholder="Search by model, shape, titanium, acetate..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass-input"
                style={{ paddingLeft: "44px" }}
              />
            </div>

            {/* Shape pill filters */}
            <div style={{ display: "flex", gap: "8px", overflowX: "auto", maxWidth: "100%" }}>
              {shapes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedShape(s)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    textTransform: "capitalize",
                    background: selectedShape === s ? "rgba(6, 182, 212, 0.2)" : "rgba(255, 255, 255, 0.03)",
                    color: selectedShape === s ? "var(--accent-cyan-light)" : "var(--text-secondary)",
                    border: selectedShape === s ? "1px solid var(--accent-cyan)" : "1px solid var(--border-glass)"
                  }}
                >
                  {s === "all" ? "All Shapes" : s}
                </button>
              ))}
            </div>

            {/* Sort selector */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", whiteSpace: "nowrap" }}>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  background: "var(--bg-glass-input)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-glass)",
                  borderRadius: "var(--radius-sm)",
                  padding: "8px 14px",
                  fontSize: "0.85rem"
                }}
              >
                <option value="featured">Featured Picks</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div
            className="glass-card"
            style={{
              padding: "60px 20px",
              textAlign: "center",
              color: "var(--text-secondary)"
            }}
          >
            <p style={{ fontSize: "1.1rem", marginBottom: "12px" }}>No eyewear found matching your filter criteria.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSelectedShape("all");
                setSearchQuery("");
              }}
              className="btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "28px"
            }}
          >
            {filteredProducts.map((p) => {
              const isWish = wishlist.some((item) => item.id === p.id);
              const activeColor = selectedCardColors[p.id] || p.colors[0];

              return (
                <div
                  key={p.id}
                  className="glass-card product-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "20px",
                    position: "relative",
                    overflow: "hidden"
                  }}
                >
                  {/* Top Badge & Wishlist */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "12px"
                    }}
                  >
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        padding: "3px 10px",
                        borderRadius: "var(--radius-full)",
                        background: "rgba(245, 158, 11, 0.18)",
                        color: "var(--accent-gold-light)",
                        border: "1px solid rgba(245, 158, 11, 0.3)"
                      }}
                    >
                      {p.tag || "Designer Frame"}
                    </span>

                    <button
                      onClick={() => onToggleWishlist(p)}
                      style={{
                        width: "34px",
                        height: "34px",
                        borderRadius: "50%",
                        background: "rgba(0,0,0,0.3)",
                        border: "1px solid var(--border-glass)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: isWish ? "#ef4444" : "var(--text-muted)",
                        transition: "all 0.2s ease"
                      }}
                      aria-label="Wishlist toggle"
                    >
                      <Heart size={16} fill={isWish ? "#ef4444" : "none"} />
                    </button>
                  </div>

                  {/* Optical Vector Preview Area */}
                  <div
                    style={{
                      height: "170px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "relative",
                      margin: "10px 0",
                      cursor: "pointer"
                    }}
                    onClick={() => onSelectProduct(p)}
                  >
                    <svg
                      viewBox="0 0 300 110"
                      style={{
                        width: "90%",
                        height: "auto",
                        filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.5))",
                        transition: "transform 0.3s ease"
                      }}
                      className="card-eyewear-svg"
                    >
                      {/* Left Lens */}
                      <ellipse
                        cx="95"
                        cy="55"
                        rx="46"
                        ry="38"
                        fill={activeColor.lensColor || "rgba(56, 189, 248, 0.2)"}
                        stroke={activeColor.hex}
                        strokeWidth="4"
                      />
                      {/* Specular glare */}
                      <path
                        d="M 65 38 Q 95 28 125 44 Q 95 40 65 38 Z"
                        fill="rgba(255,255,255,0.4)"
                      />
                      {/* Right Lens */}
                      <ellipse
                        cx="205"
                        cy="55"
                        rx="46"
                        ry="38"
                        fill={activeColor.lensColor || "rgba(56, 189, 248, 0.2)"}
                        stroke={activeColor.hex}
                        strokeWidth="4"
                      />
                      <path
                        d="M 175 38 Q 205 28 235 44 Q 205 40 175 38 Z"
                        fill="rgba(255,255,255,0.4)"
                      />
                      {/* Bridge */}
                      <path
                        d="M 141 46 Q 150 40 159 46"
                        stroke={activeColor.hex}
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                      {/* Temples */}
                      <path d="M 49 48 L 14 44" stroke={activeColor.hex} strokeWidth="3.5" strokeLinecap="round" />
                      <path d="M 251 48 L 286 44" stroke={activeColor.hex} strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Product Details */}
                  <div>
                    {/* Color swatches */}
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "12px" }}>
                      {p.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleColorChange(p.id, c);
                          }}
                          style={{
                            width: "18px",
                            height: "18px",
                            borderRadius: "50%",
                            background: c.hex,
                            border: activeColor.name === c.name ? "2px solid #ffffff" : "1px solid rgba(0,0,0,0.5)",
                            transform: activeColor.name === c.name ? "scale(1.2)" : "scale(1)",
                            transition: "all 0.15s ease"
                          }}
                          title={c.name}
                        />
                      ))}
                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "4px" }}>
                        {p.colors.length} shades
                      </span>
                    </div>

                    <h3
                      onClick={() => onSelectProduct(p)}
                      style={{
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        cursor: "pointer",
                        marginBottom: "4px",
                        transition: "color 0.2s ease"
                      }}
                      className="product-title-hover"
                    >
                      {p.name}
                    </h3>

                    <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "12px" }}>
                      {p.shape} • {p.material.split(" ")[0]} • {p.gender}
                    </div>

                    {/* Price & Action */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingTop: "14px",
                        borderTop: "1px solid var(--border-glass)"
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "1.18rem", fontWeight: 800, color: "var(--text-primary)" }}>
                          Rs. {p.price.toLocaleString()}
                        </div>
                        {p.originalPrice && (
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textDecoration: "line-through" }}>
                            Rs. {p.originalPrice.toLocaleString()}
                          </div>
                        )}
                      </div>

                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => onSelectProduct(p)}
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            background: "rgba(255, 255, 255, 0.05)",
                            border: "1px solid var(--border-glass)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "var(--text-primary)"
                          }}
                          title="Quick View Specs"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          onClick={() =>
                            onAddToCart({
                              ...p,
                              selectedColor: activeColor.name,
                              selectedLens: "Clear High-Def"
                            })
                          }
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            background: "var(--accent-gold)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#000",
                            boxShadow: "0 4px 12px rgba(245, 158, 11, 0.35)",
                            transition: "transform 0.2s ease"
                          }}
                          title="Add to Bag"
                        >
                          <ShoppingBag size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <style>{`
        .product-card:hover .card-eyewear-svg {
          transform: scale(1.08) translateY(-4px);
        }
        .product-title-hover:hover {
          color: var(--accent-cyan-light);
        }
      `}</style>
    </section>
  );
}
