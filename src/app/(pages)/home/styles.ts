import styled, { keyframes } from 'styled-components'

const bob = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
`

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`

export const Page = styled.div`
  width: 100%;
  min-height: 100vh;
  padding: 48px 24px 64px;
  background:
    radial-gradient(1100px 540px at 8% -6%, rgba(124, 58, 237, 0.3), transparent 60%),
    radial-gradient(900px 500px at 100% 0%, rgba(250, 204, 21, 0.4), transparent 55%),
    #FF7A1A;

  @media (max-width: 768px) {
    padding: 16px 8px 32px;
  }
`

export const Browser = styled.div`
  max-width: 1240px;
  margin: 0 auto;
  background: #FFFFFF;
  border-radius: 28px;
  box-shadow: 0 18px 50px -20px rgba(76, 29, 149, 0.28);
  overflow: hidden;
  border: 1px solid #ECE9F4;

  @media (max-width: 768px) {
    border-radius: 16px;
  }
`

export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 30;
  display: flex;
  align-items: center;
  gap: 24px;
  padding: 18px 36px;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border-bottom: 1px solid rgba(236, 233, 244, 0.9);

  @media (max-width: 768px) {
    padding: 12px 16px;
    gap: 8px;
  }
`

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  font-weight: 800;
  font-size: 21px;
  letter-spacing: -0.02em;

  @media (max-width: 400px) {
    font-size: 17px;
    gap: 8px;
  }
`

export const LogoMark = styled.span`
  width: 38px;
  height: 38px;
  border-radius: 13px;
  background: linear-gradient(135deg, #7C3AED, #FB7185);
  display: grid;
  place-items: center;
  color: #fff;
  box-shadow: 0 8px 18px -6px rgba(124, 58, 237, 0.6);
`

export const LogoText = styled.span`
  background: linear-gradient(120deg, #7C3AED, #E11D6B);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`

export const Menu = styled.div`
  display: flex;
  gap: 6px;
  margin-left: 8px;

  @media (max-width: 980px) {
    display: none;
  }
`

export const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #5B5670;
  flex-direction: column;
  gap: 5px;

  @media (max-width: 980px) {
    display: flex;
  }
`

export const MenuToggleLine = styled.span<{ $open?: boolean; $index?: number }>`
  display: block;
  width: 22px;
  height: 2.5px;
  background: #5B5670;
  border-radius: 2px;
  transition: 0.25s;

  ${({ $open, $index }) =>
    $open && $index === 0
      ? 'transform: rotate(45deg) translate(5px, 5px);'
      : $open && $index === 1
      ? 'opacity: 0;'
      : $open && $index === 2
      ? 'transform: rotate(-45deg) translate(5px, -5px);'
      : ''}
`

export const MobileMenu = styled.div<{ $open: boolean }>`
  display: ${({ $open }) => ($open ? 'flex' : 'none')};
  flex-direction: column;
  gap: 4px;
  padding: 16px 24px 20px;
  background: #FFFFFF;
  border-bottom: 1px solid #ECE9F4;

  @media (min-width: 981px) {
    display: none;
  }
`

export const MenuLink = styled.a<{ $active?: boolean }>`
  font-size: 15px;
  font-weight: 600;
  color: ${({ $active }) => ($active ? '#7C3AED' : '#5B5670')};
  text-decoration: none;
  padding: 9px 16px;
  border-radius: 12px;
  transition: 0.18s;
  background: ${({ $active }) => ($active ? 'rgba(124,58,237,0.1)' : 'transparent')};

  &:hover {
    color: #7C3AED;
    background: rgba(124, 58, 237, 0.07);
  }
`

export const NavRight = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 14px;

  @media (max-width: 768px) {
    gap: 8px;
  }
`

export const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  background: #F4F1FB;
  border: 1px solid #ECE9F4;
  border-radius: 999px;
  padding: 10px 16px;
  width: 230px;

  @media (max-width: 768px) {
    display: none;
  }
`

export const SearchInput = styled.input`
  border: 0;
  background: transparent;
  outline: none;
  font-family: inherit;
  font-size: 14px;
  color: #16121F;
  width: 100%;

  &::placeholder {
    color: #8E89A3;
  }
`

export const GhostBtn = styled.button`
  font-family: inherit;
  font-weight: 700;
  font-size: 14.5px;
  color: #7C3AED;
  background: rgba(124, 58, 237, 0.1);
  border: 0;
  border-radius: 999px;
  padding: 11px 20px;
  cursor: pointer;
  transition: 0.18s;

  &:hover {
    background: rgba(124, 58, 237, 0.18);
  }

  @media (max-width: 768px) {
    display: none;
  }
`

export const CartBtn = styled.div`
  position: relative;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 999px;
  cursor: pointer;
  background: linear-gradient(135deg, #0D9488, #14B8A6);
  box-shadow: 0 10px 22px -8px rgba(13, 148, 136, 0.7);

  @media (max-width: 400px) {
    width: 40px;
    height: 40px;
  }
`

export const CartCount = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  min-width: 21px;
  height: 21px;
  padding: 0 5px;
  border-radius: 999px;
  background: #FACC15;
  color: #7A4F00;
  font-size: 11.5px;
  font-weight: 800;
  display: grid;
  place-items: center;
  border: 2px solid #fff;
`

export const Hero = styled.section`
  position: relative;
  overflow: hidden;
  margin: 24px;
  border-radius: 28px;
  background: linear-gradient(125deg, #7C3AED 0%, #9333EA 38%, #E11D6B 100%);
  padding: 64px 56px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 40px;
  align-items: center;

  &::before {
    content: '';
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(250, 204, 21, 0.55), transparent 65%);
    top: -160px;
    right: -80px;
    filter: blur(8px);
  }

  &::after {
    content: '';
    position: absolute;
    width: 340px;
    height: 340px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(13, 148, 136, 0.5), transparent 65%);
    bottom: -150px;
    left: 18%;
  }

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    text-align: center;
    margin: 16px;
    padding: 40px 24px;
  }
`

export const HeroCopy = styled.div`
  position: relative;
  z-index: 2;
  color: #fff;
`

export const Pill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(8px);
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.01em;
  margin-bottom: 22px;
`

export const PillDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #FACC15;
  box-shadow: 0 0 0 4px rgba(250, 204, 21, 0.3);
`

export const HeroTitle = styled.h1`
  font-weight: 800;
  font-size: 58px;
  line-height: 1.04;
  letter-spacing: -0.025em;
  margin-bottom: 18px;

  @media (max-width: 768px) {
    font-size: 36px;
  }
`

export const HeroHighlight = styled.span`
  color: #FACC15;
`

export const HeroSub = styled.p`
  font-size: 18px;
  line-height: 1.6;
  max-width: 430px;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 500;
  margin-bottom: 32px;

  @media (max-width: 980px) {
    max-width: 100%;
  }
`

export const HeroCta = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 980px) {
    justify-content: center;
  }
`

export const CtaPrimary = styled.button`
  font-weight: 700;
  font-size: 16.5px;
  color: #5B21B6;
  background: #FACC15;
  border: 0;
  border-radius: 999px;
  padding: 17px 34px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  box-shadow: 0 16px 34px -12px rgba(250, 204, 21, 0.8);
  transition: 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 22px 40px -12px rgba(250, 204, 21, 0.9);
  }
`

export const CtaSecondary = styled.button`
  font-weight: 700;
  font-size: 16px;
  color: #fff;
  background: rgba(255, 255, 255, 0.14);
  border: 1.5px solid rgba(255, 255, 255, 0.45);
  border-radius: 999px;
  padding: 16px 28px;
  cursor: pointer;
  backdrop-filter: blur(6px);
  transition: 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.24);
  }
`

export const HeroStats = styled.div`
  display: flex;
  gap: 32px;
  margin-top: 36px;

  @media (max-width: 980px) {
    justify-content: center;
  }

  @media (max-width: 400px) {
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
  }
`

export const StatItem = styled.div``

export const StatNumber = styled.b`
  font-size: 26px;
  font-weight: 800;
  display: block;
  line-height: 1;
`

export const StatLabel = styled.span`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.82);
  font-weight: 600;
`

export const HeroVisual = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  min-height: 380px;

  @media (max-width: 980px) {
    display: none;
  }
`

export const FloatCard = styled.div`
  position: relative;
  width: 300px;
  background: rgba(255, 255, 255, 0.96);
  border-radius: 26px;
  padding: 22px;
  box-shadow: 0 30px 70px -24px rgba(225, 29, 107, 0.45);
  animation: ${bob} 5s ease-in-out infinite;
`

export const FloatTag = styled.span`
  position: absolute;
  top: 14px;
  left: 14px;
  background: #fff;
  color: #E11D6B;
  font-size: 12px;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: 999px;
  box-shadow: 0 6px 14px -6px rgba(0, 0, 0, 0.2);
  z-index: 2;
`

export const FloatImage = styled.div`
  height: 210px;
  border-radius: 18px;
  background: linear-gradient(150deg, #FDE68A, #FB7185 55%, #7C3AED);
  position: relative;
  overflow: hidden;
  display: grid;
  place-items: center;
`

export const FloatMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 16px;
`

export const FloatName = styled.h4`
  font-weight: 700;
  font-size: 17px;
`

export const FloatStars = styled.div`
  display: flex;
  gap: 2px;
  color: #CA8A04;
  margin-top: 5px;
`

export const FloatPrice = styled.div`
  font-weight: 800;
  font-size: 22px;
  color: #7C3AED;
`

export const FloatOldPrice = styled.s`
  font-size: 13px;
  color: #8E89A3;
  font-weight: 600;
  margin-right: 6px;
`

export const ChipFloat = styled.div<{ $top?: string; $left?: string; $right?: string; $bottom?: string; $delay?: string }>`
  position: absolute;
  background: #fff;
  border-radius: 16px;
  padding: 12px 16px;
  box-shadow: 0 16px 34px -14px rgba(76, 29, 149, 0.5);
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 13.5px;
  animation: ${bob} 5s ease-in-out infinite;
  top: ${({ $top }) => $top || 'auto'};
  left: ${({ $left }) => $left || 'auto'};
  right: ${({ $right }) => $right || 'auto'};
  bottom: ${({ $bottom }) => $bottom || 'auto'};
  animation-delay: ${({ $delay }) => $delay || '0s'};
`

export const ChipIcon = styled.span<{ $gradient: string }>`
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  color: #fff;
  background: ${({ $gradient }) => $gradient};
`

export const Section = styled.section`
  padding: 54px 36px;

  @media (max-width: 768px) {
    padding: 32px 20px;
  }
`

export const SectionHead = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 32px;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`

export const SectionHeadLeft = styled.div``

export const Eyebrow = styled.div`
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #E11D6B;
  margin-bottom: 8px;
`

export const SectionTitle = styled.h2`
  font-size: 32px;
  font-weight: 800;
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`

export const SectionLink = styled.a`
  font-weight: 700;
  font-size: 14.5px;
  color: #7C3AED;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 6px;
`

export const CatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 18px;

  @media (max-width: 980px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

export const CatCard = styled.div`
  text-align: center;
  background: #FFFFFF;
  border: 1px solid #ECE9F4;
  border-radius: 20px;
  padding: 24px 12px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 14px 34px -18px rgba(76, 29, 149, 0.35);
    border-color: transparent;
  }

  @media (max-width: 480px) {
    padding: 16px 8px;
  }
`

export const CatCircle = styled.div<{ $gradient: string }>`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  margin: 0 auto 14px;
  display: grid;
  place-items: center;
  color: #fff;
  background: ${({ $gradient }) => $gradient};

  @media (max-width: 480px) {
    width: 48px;
    height: 48px;
  }
`

export const CatName = styled.span`
  font-weight: 700;
  font-size: 14.5px;
  display: block;
`

export const CatCount = styled.small`
  font-size: 12px;
  color: #8E89A3;
  font-weight: 600;
`

export const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export const ProductCard = styled.div`
  background: #FFFFFF;
  border: 1px solid #ECE9F4;
  border-radius: 20px;
  overflow: hidden;
  transition: 0.22s;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-7px);
    box-shadow: 0 14px 34px -18px rgba(76, 29, 149, 0.35);
    border-color: transparent;
  }
`

export const ProductThumb = styled.div<{ $gradient: string }>`
  position: relative;
  height: 200px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: ${({ $gradient }) => $gradient};

  @media (max-width: 480px) {
    height: 160px;
  }
`

export const ProductBadge = styled.span`
  position: absolute;
  top: 14px;
  left: 14px;
  font-size: 11.5px;
  font-weight: 800;
  color: #fff;
  padding: 6px 12px;
  border-radius: 999px;
  backdrop-filter: blur(4px);
  background: rgba(0, 0, 0, 0.28);
`

export const WishlistBtn = styled.button`
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  display: grid;
  place-items: center;
  cursor: pointer;
  border: 0;
  color: #E11D6B;
  transition: 0.18s;

  &:hover {
    transform: scale(1.1);
  }
`

export const ProductBody = styled.div`
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  flex: 1;
`

export const ProductCatTag = styled.span`
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #8E89A3;
`

export const ProductName = styled.h3`
  font-weight: 700;
  font-size: 16.5px;
  line-height: 1.25;
`

export const ProductRatingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #5B5670;
  font-weight: 600;
`

export const ProductStars = styled.div`
  display: flex;
  gap: 1px;
  color: #CA8A04;
`

export const RatingCount = styled.em`
  color: #8E89A3;
  font-style: normal;
  font-weight: 600;
`

export const ProductFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
  padding-top: 6px;

  @media (max-width: 360px) {
    flex-direction: column;
    gap: 8px;
    align-items: stretch;
  }
`

export const ProductPrice = styled.div`
  font-weight: 800;
  font-size: 21px;
  color: #16121F;
`

export const ProductOldPrice = styled.s`
  font-size: 13px;
  color: #8E89A3;
  font-weight: 600;
  margin-right: 6px;
`

export const AddBtn = styled.button`
  border: 0;
  border-radius: 13px;
  padding: 11px 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 700;
  font-size: 13.5px;
  color: #fff;
  transition: 0.18s;
  background: linear-gradient(135deg, #7C3AED, #FB7185);

  &:hover {
    filter: brightness(1.08);
    transform: scale(1.04);
  }
`

export const Promo = styled.section`
  margin: 8px 36px 56px;
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  background: linear-gradient(120deg, #0D9488 0%, #7C3AED 60%, #E11D6B 100%);
  padding: 46px 52px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  color: #fff;

  &::before {
    content: '';
    position: absolute;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(250, 204, 21, 0.5), transparent 65%);
    right: 8%;
    top: -120px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
    margin: 8px 16px 32px;
    padding: 32px 24px;
  }
`

export const PromoText = styled.div`
  position: relative;
  z-index: 2;
`

export const PromoFlag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #FACC15;
  color: #7A4F00;
  font-size: 13px;
  font-weight: 800;
  padding: 7px 15px;
  border-radius: 999px;
  margin-bottom: 16px;
`

export const PromoTitle = styled.h3`
  font-weight: 800;
  font-size: 36px;
  letter-spacing: -0.02em;
  line-height: 1.1;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

export const PromoHighlight = styled.span`
  color: #FACC15;
`

export const PromoDesc = styled.p`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin-top: 8px;
  font-weight: 500;
`

export const PromoCta = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
`

export const PromoCode = styled.div`
  background: rgba(255, 255, 255, 0.16);
  border: 1.5px dashed rgba(255, 255, 255, 0.6);
  border-radius: 14px;
  padding: 12px 22px;
  font-weight: 800;
  letter-spacing: 0.12em;
  font-size: 18px;
`

export const PromoBtn = styled.button`
  background: #fff;
  color: #7C3AED;
  border: 0;
  border-radius: 999px;
  padding: 15px 32px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 16px 30px -14px rgba(0, 0, 0, 0.4);
  transition: 0.2s;

  &:hover {
    transform: translateY(-2px);
  }
`

export const Footer = styled.footer`
  background: #16121F;
  color: #fff;
  padding: 44px 36px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    padding: 32px 20px;
    flex-direction: column;
    text-align: center;
  }
`

export const FooterLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  font-weight: 800;
  font-size: 21px;
  letter-spacing: -0.02em;

  span {
    color: #fff;
  }
`

export const FooterLinks = styled.div`
  display: flex;
  gap: 40px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.66);
  font-weight: 600;
  flex-wrap: wrap;

  a {
    color: rgba(255, 255, 255, 0.66);
    text-decoration: none;

    &:hover {
      color: #fff;
    }
  }
`

export const Social = styled.div`
  display: flex;
  gap: 12px;
`

export const SocialIcon = styled.span`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: grid;
  place-items: center;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.18);
  }
`
