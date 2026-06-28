'use client'

import { useState } from 'react'
import { ShoppingBag, Search, Heart, Plus, ArrowRight, Zap, Truck, Star, X } from 'lucide-react'
import {
  Page,
  Browser,
  Nav,
  Logo,
  LogoMark,
  LogoText,
  Menu,
  MenuLink,
  MenuToggle,
  MenuToggleLine,
  MobileMenu,
  NavRight,
  SearchBar,
  SearchInput,
  GhostBtn,
  CartBtn,
  CartCount,
  Hero,
  HeroCopy,
  Pill,
  PillDot,
  HeroTitle,
  HeroHighlight,
  HeroSub,
  HeroCta,
  CtaPrimary,
  CtaSecondary,
  HeroStats,
  StatItem,
  StatNumber,
  StatLabel,
  HeroVisual,
  FloatCard,
  FloatTag,
  FloatImage,
  FloatMeta,
  FloatName,
  FloatStars,
  FloatPrice,
  FloatOldPrice,
  ChipFloat,
  ChipIcon,
  Section,
  SectionHead,
  SectionHeadLeft,
  Eyebrow,
  SectionTitle,
  SectionLink,
  CatsGrid,
  CatCard,
  CatCircle,
  CatName,
  CatCount,
  ProductsGrid,
  ProductCard,
  ProductThumb,
  ProductBadge,
  WishlistBtn,
  ProductBody,
  ProductCatTag,
  ProductName,
  ProductRatingRow,
  ProductStars,
  RatingCount,
  ProductFoot,
  ProductPrice,
  ProductOldPrice,
  AddBtn,
  Promo,
  PromoText,
  PromoFlag,
  PromoTitle,
  PromoHighlight,
  PromoDesc,
  PromoCta,
  PromoCode,
  PromoBtn,
  Footer,
  FooterLogo,
  FooterLinks,
  Social,
  SocialIcon,
} from './styles'

const categories = [
  { name: 'Fashion', count: '1.2k', gradient: 'linear-gradient(135deg,#7C3AED,#9333EA)' },
  { name: 'Tech', count: '860', gradient: 'linear-gradient(135deg,#FB7185,#E11D6B)' },
  { name: 'Home', count: '2.1k', gradient: 'linear-gradient(135deg,#0D9488,#14B8A6)' },
  { name: 'Beauty', count: '540', gradient: 'linear-gradient(135deg,#FACC15,#F59E0B)' },
  { name: 'Sports', count: '730', gradient: 'linear-gradient(135deg,#6366F1,#8B5CF6)' },
  { name: 'Books', count: '980', gradient: 'linear-gradient(135deg,#0D9488,#7C3AED)' },
]

const products = [
  { cat: 'Footwear', name: 'Neon Runner Sneakers', rating: 4.8, reviews: 312, price: 79, old: 120, badge: '-34%', gradient: 'linear-gradient(150deg,#FB7185,#7C3AED)' },
  { cat: 'Audio', name: 'Glow Wireless Buds', rating: 4.9, reviews: 540, price: 59, old: 89, badge: 'Hot', gradient: 'linear-gradient(150deg,#0D9488,#14B8A6)' },
  { cat: 'Accessories', name: 'Lumen Smart Watch', rating: 4.7, reviews: 208, price: 149, old: 199, badge: 'New', gradient: 'linear-gradient(150deg,#FACC15,#F59E0B)' },
  { cat: 'Home', name: 'Aurora Table Lamp', rating: 4.6, reviews: 176, price: 42, old: 65, badge: '-35%', gradient: 'linear-gradient(150deg,#6366F1,#E11D6B)' },
]

function renderStar(filled: boolean) {
  return (
    <Star
      key={String(filled)}
      size={14}
      fill={filled ? '#CA8A04' : 'none'}
      stroke={filled ? '#CA8A04' : '#8E89A3'}
    />
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <Page>
      <Browser>
        <Nav>
          <Logo>
            <LogoMark>
              <ShoppingBag size={21} />
            </LogoMark>
            <span>Ecommerce <LogoText>App</LogoText></span>
          </Logo>
          <Menu>
            <MenuLink href="#" $active>Home</MenuLink>
            <MenuLink href="#">Shop</MenuLink>
            <MenuLink href="#">Categories</MenuLink>
            <MenuLink href="#">Deals</MenuLink>
          </Menu>
          <NavRight>
            <SearchBar>
              <Search size={17} color="#8E89A3" />
              <SearchInput placeholder="Search products…" />
            </SearchBar>
            <GhostBtn>Sign in</GhostBtn>
            <MenuToggle onClick={() => setMenuOpen(!menuOpen)}>
              <MenuToggleLine $open={menuOpen} $index={0} />
              <MenuToggleLine $open={menuOpen} $index={1} />
              <MenuToggleLine $open={menuOpen} $index={2} />
            </MenuToggle>
            <CartBtn>
              <ShoppingBag size={20} color="#fff" />
              <CartCount>3</CartCount>
            </CartBtn>
          </NavRight>
        </Nav>

        <MobileMenu $open={menuOpen}>
          <MenuLink href="#" $active onClick={() => setMenuOpen(false)}>Home</MenuLink>
          <MenuLink href="#" onClick={() => setMenuOpen(false)}>Shop</MenuLink>
          <MenuLink href="#" onClick={() => setMenuOpen(false)}>Categories</MenuLink>
          <MenuLink href="#" onClick={() => setMenuOpen(false)}>Deals</MenuLink>
        </MobileMenu>

        <Hero>
          <HeroCopy>
            <Pill>
              <PillDot />
              Summer drop is live — up to 50% off
            </Pill>
            <HeroTitle>
              Shop Smarter,<br />
              <HeroHighlight>Live Brighter.</HeroHighlight>
            </HeroTitle>
            <HeroSub>
              Curated essentials, bold colors, and AI-picked finds delivered to your door. Everything you love, in one bright place.
            </HeroSub>
            <HeroCta>
              <CtaPrimary>
                Start shopping
                <ArrowRight size={18} />
              </CtaPrimary>
              <CtaSecondary>Browse deals</CtaSecondary>
            </HeroCta>
            <HeroStats>
              <StatItem>
                <StatNumber>12k+</StatNumber>
                <StatLabel>Products</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>4.9★</StatNumber>
                <StatLabel>Avg rating</StatLabel>
              </StatItem>
              <StatItem>
                <StatNumber>98%</StatNumber>
                <StatLabel>Happy buyers</StatLabel>
              </StatItem>
            </HeroStats>
          </HeroCopy>
          <HeroVisual>
            <FloatCard>
              <FloatTag>Best seller</FloatTag>
              <FloatImage>
                <ShoppingBag size={120} color="rgba(255,255,255,0.92)" />
              </FloatImage>
              <FloatMeta>
                <div>
                  <FloatName>Aura Tote Bag</FloatName>
                  <FloatStars>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} size={14} fill="#CA8A04" stroke="#CA8A04" />
                    ))}
                  </FloatStars>
                </div>
                <FloatPrice>
                  <FloatOldPrice>$89</FloatOldPrice>$59
                </FloatPrice>
              </FloatMeta>
            </FloatCard>
            <ChipFloat $top="6%" $left="-6%" $delay="0.6s">
              <ChipIcon $gradient="linear-gradient(135deg,#0D9488,#14B8A6)">
                <Truck size={18} />
              </ChipIcon>
              Free shipping
            </ChipFloat>
            <ChipFloat $bottom="8%" $right="-8%" $delay="1.2s">
              <ChipIcon $gradient="linear-gradient(135deg,#FB7185,#E11D6B)">
                <Zap size={18} />
              </ChipIcon>
              Same-day delivery
            </ChipFloat>
          </HeroVisual>
        </Hero>

        <Section>
          <SectionHead>
            <SectionHeadLeft>
              <Eyebrow>Browse by vibe</Eyebrow>
              <SectionTitle>Featured categories</SectionTitle>
            </SectionHeadLeft>
            <SectionLink href="#">
              View all <ArrowRight size={16} />
            </SectionLink>
          </SectionHead>
          <CatsGrid>
            {categories.map((cat) => (
              <CatCard key={cat.name}>
                <CatCircle $gradient={cat.gradient}>
                  <ShoppingBag size={28} />
                </CatCircle>
                <CatName>{cat.name}</CatName>
                <CatCount>{cat.count} items</CatCount>
              </CatCard>
            ))}
          </CatsGrid>
        </Section>

        <Section style={{ paddingTop: 0 }}>
          <SectionHead>
            <SectionHeadLeft>
              <Eyebrow>Picked for you</Eyebrow>
              <SectionTitle>Trending now</SectionTitle>
            </SectionHeadLeft>
            <SectionLink href="#">
              See all products <ArrowRight size={16} />
            </SectionLink>
          </SectionHead>
          <ProductsGrid>
            {products.map((p) => (
              <ProductCard key={p.name}>
                <ProductThumb $gradient={p.gradient}>
                  <ProductBadge>{p.badge}</ProductBadge>
                  <WishlistBtn>
                    <Heart size={18} />
                  </WishlistBtn>
                  <ShoppingBag size={88} color="rgba(255,255,255,0.95)" />
                </ProductThumb>
                <ProductBody>
                  <ProductCatTag>{p.cat}</ProductCatTag>
                  <ProductName>{p.name}</ProductName>
                  <ProductRatingRow>
                    <ProductStars>
                      {[1, 2, 3, 4, 5].map((i) => renderStar(i <= Math.round(p.rating)))}
                    </ProductStars>
                    {p.rating} <RatingCount>({p.reviews})</RatingCount>
                  </ProductRatingRow>
                  <ProductFoot>
                    <ProductPrice>
                      <ProductOldPrice>${p.old}</ProductOldPrice>${p.price}
                    </ProductPrice>
                    <AddBtn>
                      <Plus size={16} /> Add
                    </AddBtn>
                  </ProductFoot>
                </ProductBody>
              </ProductCard>
            ))}
          </ProductsGrid>
        </Section>

        <Promo>
          <PromoText>
            <PromoFlag>
              <Zap size={16} /> Limited time
            </PromoFlag>
            <PromoTitle>
              Get <PromoHighlight>30% off</PromoHighlight> your first order
            </PromoTitle>
            <PromoDesc>
              Sign up today and brighten up your cart — discount applied instantly at checkout.
            </PromoDesc>
          </PromoText>
          <PromoCta>
            <PromoCode>BRIGHT30</PromoCode>
            <PromoBtn>Claim offer</PromoBtn>
          </PromoCta>
        </Promo>

        <Footer>
          <FooterLogo>
            <LogoMark>
              <ShoppingBag size={21} />
            </LogoMark>
            <span>Ecommerce <LogoText>App</LogoText></span>
          </FooterLogo>
          <FooterLinks>
            <a href="#">About</a>
            <a href="#">Shop</a>
            <a href="#">Support</a>
            <a href="#">Careers</a>
            <a href="#">Privacy</a>
          </FooterLinks>
          <Social>
            <SocialIcon><Heart size={18} /></SocialIcon>
            <SocialIcon><Star size={18} /></SocialIcon>
            <SocialIcon><ShoppingBag size={18} /></SocialIcon>
          </Social>
        </Footer>
      </Browser>
    </Page>
  )
}
