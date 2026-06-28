'use client'

import Link from 'next/link'
import { Star } from 'lucide-react'
import {
  Page,
  Header,
  Logo,
  LogoIcon,
  LogoText,
  Nav,
  NavCta,
  Hero,
  HeroContent,
  Badge,
  HeroTitle,
  GradientText,
  HeroSubtitle,
  HeroButtons,
  PrimaryBtn,
  SecondaryBtn,
  ScrollIndicator,
  ScrollArrow,
  SectionHeader,
  SectionBadge,
  SectionTitle,
  SectionDesc,
  CategoriesSection,
  CategoriesGrid,
  CategoryCard,
  CategoryIcon,
  CategoryName,
  CategoryCount,
  ProductsSection,
  ProductsGrid,
  ProductCard,
  ProductImage,
  ProductInfo,
  ProductCategoryTag,
  ProductName,
  ProductRating,
  ProductFooter,
  ProductPrice,
  AddToCartBtn,
  NewsletterSection,
  NewsletterContent,
  NewsletterTitle,
  NewsletterDesc,
  NewsletterForm,
  NewsletterInput,
  NewsletterBtn,
  Footer,
  FooterContent,
  FooterBrand,
  FooterLogoText,
  FooterDesc,
  FooterLinks,
  FooterCol,
  FooterBottom,
} from './styles'

const categories = [
  { name: 'Electronics', icon: '📱', count: 42 },
  { name: 'Fashion', icon: '👕', count: 28 },
  { name: 'Home & Living', icon: '🏠', count: 35 },
  { name: 'Sports', icon: '⚽', count: 18 },
]

const products = [
  { name: 'Smartphone Pro Max', category: 'Electronics', price: '$999.00', rating: 5 },
  { name: 'Runner X Sneakers', category: 'Sports', price: '$89.90', rating: 4 },
  { name: 'Bluetooth Headphones', category: 'Electronics', price: '$49.90', rating: 5 },
  { name: 'Executive Backpack', category: 'Fashion', price: '$79.90', rating: 4 },
  { name: 'Home Office Kit', category: 'Home & Living', price: '$299.00', rating: 5 },
  { name: 'Smart Watch', category: 'Electronics', price: '$199.00', rating: 4 },
]

export default function Home() {
  return (
    <Page>
      <Header>
        <Link href="/home" style={{ textDecoration: 'none' }}>
          <Logo>
            <LogoIcon>◆</LogoIcon>
            <LogoText>StoreFront</LogoText>
          </Logo>
        </Link>
        <Nav>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <NavCta href="#newsletter">Get Offers</NavCta>
        </Nav>
      </Header>

      <Hero>
        <HeroContent>
          <Badge>Premium Store</Badge>
          <HeroTitle>
            Discover the Best in{' '}
            <GradientText>Tech & Style</GradientText>
          </HeroTitle>
          <HeroSubtitle>
            Curated products at the best prices. Free shipping on orders over $99.
            Join thousands of satisfied customers worldwide.
          </HeroSubtitle>
          <HeroButtons>
            <PrimaryBtn href="/products">Shop Now</PrimaryBtn>
            <SecondaryBtn href="#categories">Explore Categories</SecondaryBtn>
          </HeroButtons>
        </HeroContent>
        <ScrollIndicator>
          <span>Scroll</span>
          <ScrollArrow />
        </ScrollIndicator>
      </Hero>

      <CategoriesSection id="categories">
        <SectionHeader>
          <SectionBadge>Categories</SectionBadge>
          <SectionTitle>
            Shop by <GradientText>Category</GradientText>
          </SectionTitle>
          <SectionDesc>
            Browse our curated categories and find exactly what you need.
          </SectionDesc>
        </SectionHeader>
        <CategoriesGrid>
          {categories.map((cat) => (
            <CategoryCard key={cat.name} href={`/products?category=${cat.name}`}>
              <CategoryIcon>{cat.icon}</CategoryIcon>
              <CategoryName>{cat.name}</CategoryName>
              <CategoryCount>{cat.count} products</CategoryCount>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </CategoriesSection>

      <ProductsSection id="products">
        <SectionHeader>
          <SectionBadge>Featured</SectionBadge>
          <SectionTitle>
            <GradientText>Top Picks</GradientText> This Week
          </SectionTitle>
          <SectionDesc>
            Best selling and top rated products curated just for you.
          </SectionDesc>
        </SectionHeader>
        <ProductsGrid>
          {products.map((product) => (
            <ProductCard key={product.name}>
              <ProductImage>🛍️</ProductImage>
              <ProductInfo>
                <ProductCategoryTag>{product.category}</ProductCategoryTag>
                <ProductName>{product.name}</ProductName>
                <ProductRating>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < product.rating ? '#f59e0b' : 'none'}
                      stroke={i < product.rating ? '#f59e0b' : '#475569'}
                    />
                  ))}
                </ProductRating>
                <ProductFooter>
                  <ProductPrice>{product.price}</ProductPrice>
                  <AddToCartBtn>Add to Cart</AddToCartBtn>
                </ProductFooter>
              </ProductInfo>
            </ProductCard>
          ))}
        </ProductsGrid>
      </ProductsSection>

      <NewsletterSection id="newsletter">
        <NewsletterContent>
          <NewsletterTitle>Stay in the Loop</NewsletterTitle>
          <NewsletterDesc>
            Subscribe to receive exclusive offers, new arrivals, and insider-only deals.
          </NewsletterDesc>
          <NewsletterForm>
            <NewsletterInput type="email" placeholder="Enter your email" required />
            <NewsletterBtn type="submit">Subscribe</NewsletterBtn>
          </NewsletterForm>
        </NewsletterContent>
      </NewsletterSection>

      <Footer>
        <FooterContent>
          <FooterBrand>
            <LogoIcon>◆</LogoIcon>
            <FooterLogoText>StoreFront</FooterLogoText>
            <FooterDesc>
              Your premium destination for tech, fashion, and lifestyle products.
            </FooterDesc>
          </FooterBrand>
          <FooterLinks>
            <FooterCol>
              <h4>Shop</h4>
              <a href="/products">All Products</a>
              <a href="#categories">Categories</a>
              <a href="#products">Featured</a>
              <a href="#">Sales</a>
            </FooterCol>
            <FooterCol>
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Careers</a>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </FooterCol>
            <FooterCol>
              <h4>Support</h4>
              <a href="#">Help Center</a>
              <a href="#">Shipping</a>
              <a href="#">Returns</a>
              <a href="#">Contact</a>
            </FooterCol>
          </FooterLinks>
        </FooterContent>
        <FooterBottom>
          <p>&copy; 2026 StoreFront. All rights reserved.</p>
        </FooterBottom>
      </Footer>
    </Page>
  )
}
