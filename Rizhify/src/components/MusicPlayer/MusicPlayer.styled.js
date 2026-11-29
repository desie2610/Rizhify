import { createGlobalStyle, css, styled } from 'styled-components'

const coverTone = (tone) => {
  const tones = {
    all: 'linear-gradient(145deg, #d9dde2, #626a73)',
    0: 'linear-gradient(145deg, #eef0f2, #777e87)',
    1: 'linear-gradient(145deg, #cfd4da, #454b52)',
    2: 'linear-gradient(145deg, #bfc5cc, #696f78)',
    3: 'linear-gradient(145deg, #f4f5f6, #4a5058)',
  }
  return tones[tone] || tones.all
}

const rangeTrack = css`
  appearance: none;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: linear-gradient(to right, #fff 0%, #fff var(--range-progress, 0%), #55555a var(--range-progress, 0%), #55555a 100%);
  cursor: pointer;
  accent-color: #fff;

  &:hover {
    background: linear-gradient(to right, #fff 0%, #fff var(--range-progress, 0%), #55555a var(--range-progress, 0%), #55555a 100%);
  }

  &::-webkit-slider-thumb {
    appearance: none;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #fff;
    opacity: 0;
  }

  &:hover::-webkit-slider-thumb,
  &:focus-visible::-webkit-slider-thumb {
    opacity: 1;
  }

  &::-moz-range-thumb {
    width: 12px;
    height: 12px;
    border: 0;
    border-radius: 50%;
    background: #fff;
    opacity: 0;
  }

  &:hover::-moz-range-thumb,
  &:focus-visible::-moz-range-thumb {
    opacity: 1;
  }
`

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    min-width: 320px;
    height: 100%;
    margin: 0;
  }

  @media (max-width: 620px) {
    html, body, #root {
      height: 100dvh;
      overflow: hidden;
      overscroll-behavior: none;
    }
  }

  body {
    color: #f5f5f6;
    background: #09090c;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    font-size: 14px;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  button, input {
    font: inherit;
  }

  button {
    color: inherit;
  }

  button:focus-visible, input:focus-visible, [role="button"]:focus-visible {
    outline: 2px solid #d6dae0;
    outline-offset: 3px;
  }

  ::selection {
    color: #17191c;
    background: #d6dae0;
  }
`

export const AppShell = styled.div`
  display: grid;
  width: 100%;
  height: 100%;
  min-height: 560px;
  padding: 8px;
  gap: 8px;
  grid-template-columns: 248px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) 88px;
  background:
    radial-gradient(ellipse at 75% -8%, rgba(205, 211, 219, 0.10), transparent 38%),
    #09090c;

  @media (max-width: 900px) {
    grid-template-columns: 215px minmax(0, 1fr);
  }

  @media (max-width: 620px) {
    min-height: 0;
    height: 100dvh;
    padding: 5px;
    gap: 5px;
    grid-template-columns: 62px minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) 82px;
  }
`

export const Sidebar = styled.aside`
  display: flex;
  min-height: 0;
  flex-direction: column;
  overflow: hidden;
  padding: 23px 12px 12px;
  border-radius: 9px;
  background: #111114;

  @media (max-width: 620px) {
    align-items: center;
    justify-content: center;
    padding: 15px 0 8px;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 11px 26px;
  color: #f7f7f8;
  font-size: 22px;
  font-weight: 780;
  letter-spacing: -1.2px;

  .brand-dot {
    color: #d7dbe1;
  }

  @media (max-width: 620px) {
    width: 50px;
    min-width: 50px;
    margin-inline: auto;
    justify-content: center;
    padding: 0;
    margin-bottom: 16px;
    font-size: 0;
  }
`

export const BrandMark = styled.div`
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 11px;
  color: #17191c;
  background: linear-gradient(145deg, #f1f3f5, #9da4ad);
`

export const Navigation = styled.nav`
  display: grid;
  gap: 4px;
  padding-bottom: 27px;
  border-bottom: 1px solid #252529;
  width: 100%;

  @media (max-width: 620px) {
    width: 50px;
    min-width: 50px;
    margin-inline: auto;
    place-items: center;
    padding-bottom: 10px;
    border-bottom: 0;
  }
`

export const NavButton = styled.button`
  display: flex;
  align-items: center;
  gap: 15px;
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  color: ${({ $active }) => ($active ? '#f5f5f6' : '#a4a4ab')};
  background: ${({ $active }) => ($active ? '#252529' : 'transparent')};
  text-align: left;
  font-weight: ${({ $active }) => ($active ? 650 : 520)};
  cursor: pointer;
  transition: color 140ms ease, background 140ms ease;

  &:hover {
    color: #fff;
    background: #202024;
  }

  svg {
    flex: 0 0 auto;
    color: ${({ $active }) => ($active ? '#dce0e5' : 'currentColor')};
  }

  @media (max-width: 620px) {
    position: relative;
    width: 50px;
    justify-content: center;
    align-items: center;
    padding: 0;
    font-size: 0;
    svg {
      width: 22px;
      height: 22px;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
`

export const NewsIndicator = styled.span`
  position: absolute;
  top: 18px;
  right: 18px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #e7ebf0;
  box-shadow: 0 0 8px 2px rgba(220, 225, 231, 0.62);
  animation: news-glow 1.8s ease-in-out infinite;

  @keyframes news-glow {
    50% {
      opacity: 0.45;
      box-shadow: 0 0 3px 1px rgba(220, 225, 231, 0.35);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @media (max-width: 460px) {
    top: 16px;
    right: 16px;
  }
`

export const LibraryHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 8px 11px 11px;

  @media (max-width: 620px) {
    justify-content: center;
    padding: 17px 0 11px;
  }
`

export const LibraryTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  overflow: hidden;
  color: #a4a4ab;
  font-size: 13px;
  font-weight: 650;
  white-space: nowrap;

  svg {
    flex: 0 0 auto;
  }

  @media (max-width: 620px) {
    font-size: 0;
    svg {
      width: 22px;
      height: 22px;
    }
  }
`

export const IconButton = styled.button`
  display: grid;
  width: 30px;
  height: 30px;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #a4a4ab;
  background: transparent;
  cursor: pointer;

  &:hover {
    color: #fff;
    background: #29292e;
  }
`

export const LibraryActions = styled.div`
  display: grid;
  gap: 6px;
  padding: 2px 3px 14px;

  @media (max-width: 620px) {
    display: none;
  }
`

export const LibraryAction = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: #1d1d21;
  }

  span:last-child {
    display: grid;
    gap: 2px;
    min-width: 0;
  }

  strong {
    overflow: hidden;
    color: #e8e8eb;
    font-size: 12px;
    font-weight: 600;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  small {
    color: #85858e;
    font-size: 10px;
  }
`

export const ActionIcon = styled.div`
  display: grid;
  width: ${({ $small }) => ($small ? '27px' : '34px')};
  height: ${({ $small }) => ($small ? '27px' : '34px')};
  flex: 0 0 auto;
  place-items: center;
  border-radius: 7px;
  color: ${({ $purple }) => ($purple ? '#fff' : '#151516')};
  background: ${({ $purple }) => ($purple ? '#575d65' : 'linear-gradient(145deg, #eef0f2, #969da6)')};
`

export const PlaylistList = styled.div`
  display: grid;
  align-content: start;
  gap: 3px;
  min-height: 0;
  flex: 1;
  overflow: auto;
  padding: 2px 3px;

  @media (max-width: 620px) {
    width: 100%;
    max-width: 50px;
    margin-inline: auto;
    padding: 4px 0 0;
  }

  &::-webkit-scrollbar {
    width: 5px;
  }
  &::-webkit-scrollbar-thumb {
    border-radius: 8px;
    background: #39393e;
  }
`

export const PlaylistHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 12px 7px;
  color: #85858e;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;

  @media (max-width: 620px) {
    justify-content: center;
    padding: 10px 0 5px;

    span {
      display: none;
    }
  }
`

export const PlaylistCreateButton = styled.button`
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #a4a4ab;
  background: transparent;
  cursor: pointer;

  &:hover {
    color: #fff;
    background: #303035;
  }

  @media (max-width: 620px) {
    width: 34px;
    height: 34px;
  }
`

export const PlaylistEntry = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 2px;
  border-radius: 6px;

  &:hover {
    background: #202024;
  }

  @media (max-width: 620px) {
    justify-content: center;
  }
`

export const PlaylistItem = styled.button`
  display: flex;
  flex: 1;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  padding: 7px;
  border: 0;
  border-radius: 6px;
  background: ${({ $active }) => ($active ? '#242428' : 'transparent')};
  text-align: left;
  cursor: pointer;

  &:hover {
    background: #202024;
  }

  & > span:last-child {
    display: grid;
    min-width: 0;
    gap: 3px;
  }

  strong, small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    color: ${({ $active }) => ($active ? '#fff' : '#dedee1')};
    font-size: 12px;
    font-weight: 590;
  }

  small {
    color: #85858e;
    font-size: 10px;
  }

  @media (max-width: 620px) {
    width: 50px;
    height: 52px;
    flex: 0 0 auto;
    justify-content: center;
    align-items: center;
    padding: 0;
    & > span:last-child {
      display: none;
    }
  }
`

export const PlaylistMore = styled.button`
  display: grid;
  width: 28px;
  height: 28px;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #a4a4ab;
  background: transparent;
  opacity: 0;
  cursor: pointer;

  ${PlaylistEntry}:hover &,
  &:focus-visible {
    opacity: 1;
  }

  &:hover {
    color: #fff;
    background: #37373d;
  }

  @media (hover: none) and (min-width: 621px) {
    opacity: 1;
  }

  @media (max-width: 620px) {
    display: none;
  }
`

export const PlaylistCover = styled.div`
  display: grid;
  width: ${({ $small }) => ($small ? '27px' : '40px')};
  height: ${({ $small }) => ($small ? '27px' : '40px')};
  flex: 0 0 auto;
  place-items: center;
  border-radius: ${({ $small }) => ($small ? '5px' : '6px')};
  color: rgba(255, 255, 255, 0.92);
  background: ${({ $tone }) => coverTone($tone)};

  @media (max-width: 620px) {
    width: 32px;
    height: 32px;
    border-radius: 0;
    color: #e4e6e9;
    background: transparent;
  }
`

export const CoverImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
`

export const SidebarFooter = styled.div`
  padding: 12px 9px 3px;
  color: #686870;
  font-size: 10px;

  @media (max-width: 620px) {
    display: none;
  }
`

export const MainColumn = styled.main`
  display: flex;
  min-width: 0;
  min-height: 0;
  flex-direction: column;
  overflow: hidden;
  border-radius: 9px;
  background: #141417;
`

export const Topbar = styled.header`
  display: flex;
  height: 64px;
  flex: 0 0 auto;
  align-items: center;
  justify-content: flex-end;
  padding: 0 28px;
  background: rgba(17, 17, 20, 0.66);

  @media (max-width: 620px) {
    height: 54px;
    padding: 0 12px;
  }

  @media (max-width: 360px) {
    height: 50px;
    padding: 0 8px;
  }
`

export const HistoryButtons = styled.div`
  display: flex;
  gap: 8px;

  @media (max-width: 360px) {
    gap: 4px;

    button {
      width: 26px;
      height: 26px;
      font-size: 23px;
    }
  }
`

export const RoundButton = styled.button`
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #b6b6bc;
  background: #09090c;
  font-size: 27px;
  line-height: 1;
  cursor: pointer;

  &:disabled {
    color: #67676e;
    cursor: default;
  }

  span {
    transform: translateY(-2px);
  }
`

export const TopbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const NetworkStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: ${({ $online }) => ($online ? '#57dc8c' : '#8f9298')};
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;

  span {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ $online }) => ($online ? '#43e89b' : '#777a80')};
    box-shadow: 0 0 10px ${({ $online }) => ($online ? 'rgba(67, 232, 155, .35)' : 'rgba(119, 122, 128, .2)')};
  }

  @media (max-width: 620px) {
    gap: 5px;
    font-size: 9px;

    span {
      width: 8px;
      height: 8px;
    }
  }
`

export const InstallButton = styled.button`
  display: flex;
  min-height: 35px;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  border: 1px solid rgba(210, 214, 220, 0.35);
  border-radius: 999px;
  color: #d7dbe1;
  background: rgba(210, 214, 220, 0.08);
  font-size: 11px;
  font-weight: 650;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: rgba(210, 214, 220, 0.15);
  }

  @media (max-width: 420px) {
    width: 31px;
    min-height: 31px;
    justify-content: center;
    padding: 0;
    font-size: 0;
  }
`

export const UploadButton = styled.button`
  display: flex;
  min-height: 35px;
  align-items: center;
  gap: 7px;
  padding: 0 14px;
  border: 1px solid #39393f;
  border-radius: 999px;
  color: #ececef;
  background: #202024;
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  transition: background 140ms ease, transform 140ms ease;

  &:hover {
    transform: scale(1.025);
    background: #2b2b30;
  }

  svg {
    color: #d8dde3;
  }

  @media (max-width: 620px) {
    min-height: 31px;
    padding: 0 10px;
    font-size: 10px;
  }

  @media (max-width: 420px) {
    position: relative;
    display: block;
    width: 31px;
    height: 31px;
    padding: 0;
    font-size: 0;

    svg {
      position: absolute;
      top: 50%;
      left: 50%;
      margin: 0;
      transform: translate(-50%, -50%);
    }
  }
`

export const Content = styled.div`
  min-height: 0;
  flex: 1;
  overflow: auto;
  padding: 7px 30px 35px;

  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-thumb {
    border: 2px solid #141417;
    border-radius: 8px;
    background: #48484e;
  }

  @media (max-width: 620px) {
    padding: 4px 10px 18px;
  }

  @media (max-width: 360px) {
    padding-right: 7px;
    padding-left: 7px;
  }
`

export const SearchField = styled.div`
  display: flex;
  max-width: 420px;
  height: 43px;
  align-items: center;
  gap: 11px;
  margin: 6px 0 20px;
  padding: 0 13px;
  border: 1px solid #39393f;
  border-radius: 6px;
  color: #a5a5ad;
  background: #242428;

  &:focus-within {
    border-color: #777780;
  }

  input {
    min-width: 0;
    flex: 1;
    border: 0;
    outline: 0;
    color: #f5f5f6;
    background: transparent;
    font-size: 13px;
  }

  input::placeholder {
    color: #888890;
  }
`

export const Hero = styled.section`
  display: flex;
  min-height: 207px;
  align-items: end;
  gap: 24px;
  padding: 26px 26px 24px;
  border-radius: 8px;
  background: ${({ $isPlaylist }) => (
    $isPlaylist
      ? 'linear-gradient(135deg, rgba(87, 65, 163, .52), rgba(32, 29, 45, .22) 70%), linear-gradient(#292633, #17171b)'
      : 'linear-gradient(135deg, rgba(176, 182, 190, .34), rgba(91, 96, 103, .18) 72%), linear-gradient(#292b2f, #17171b)'
  )};

  @media (max-width: 620px) {
    min-height: 155px;
    gap: 14px;
    padding: 18px 14px;
  }

  @media (max-width: 360px) {
    min-height: 142px;
    gap: 10px;
    padding: 14px 10px;
  }
`

export const HeroCover = styled.div`
  display: grid;
  width: 144px;
  height: 144px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 5px;
  color: rgba(255, 255, 255, 0.92);
  background: ${({ $tone }) => coverTone($tone)};
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.25);

  @media (max-width: 620px) {
    width: 98px;
    height: 98px;
  }

  @media (max-width: 360px) {
    width: 76px;
    height: 76px;
  }
`

export const HeroInfo = styled.div`
  min-width: 0;
  padding-bottom: 2px;

  .eyebrow {
    display: block;
    margin-bottom: 7px;
    color: #ebebee;
    font-size: 10px;
    font-weight: 650;
    letter-spacing: 0.02em;
  }

  h1 {
    overflow: hidden;
    margin: 0 0 7px;
    color: #fff;
    font-size: clamp(29px, 4vw, 48px);
    font-weight: 760;
    letter-spacing: -0.055em;
    line-height: 1.05;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  p, .hero-count {
    color: #c8c8ce;
    font-size: 11px;
  }

  .hero-count {
    display: inline-block;
    margin-top: 11px;
    color: #f2f2f4;
    font-weight: 600;
  }

  @media (max-width: 620px) {
    h1 {
      font-size: clamp(23px, 6vw, 33px);
    }
    p {
      font-size: 10px;
    }
  }

  @media (max-width: 360px) {
    h1 {
      margin-bottom: 5px;
      font-size: 20px;
    }

    .eyebrow {
      margin-bottom: 5px;
      font-size: 9px;
    }

    p {
      font-size: 9px;
    }

    .hero-count {
      margin-top: 7px;
      font-size: 9px;
    }
  }
`

export const TrackToolbar = styled.div`
  display: flex;
  min-height: 86px;
  align-items: center;
  gap: 17px;

  @media (max-width: 620px) {
    min-height: 68px;
    gap: 12px;
  }
`

export const PlayButton = styled.button`
  display: grid;
  width: 48px;
  height: 48px;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #17191c;
  background: linear-gradient(145deg, #f1f3f5, #a3a9b1);
  cursor: pointer;
  transition: transform 140ms ease, background 140ms ease;

  &:hover {
    transform: scale(1.06);
    background: #dfe3e8;
  }
`

export const QuietAction = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 4px;
  border: 0;
  color: ${({ $danger }) => ($danger ? '#e99595' : '#aaaab1')};
  background: transparent;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    color: ${({ $danger }) => ($danger ? '#ffb0b0' : '#fff')};
  }

  svg {
    color: #d8dde3;
  }
`

export const Toast = styled.div`
  position: fixed;
  z-index: 20;
  right: 24px;
  bottom: 106px;
  max-width: min(360px, calc(100vw - 32px));
  padding: 11px 15px;
  border: 1px solid #34343a;
  border-radius: 7px;
  color: #f5f5f6;
  background: #27272c;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35);
  font-size: 12px;
`

export const ErrorMessage = styled.div`
  margin: 0 0 10px;
  color: #ff9a9a;
  font-size: 12px;
`

export const PersistenceNotice = styled.div`
  margin: 0 0 10px;
  padding: 10px 12px;
  border: 1px solid rgba(226, 167, 80, 0.3);
  border-radius: 6px;
  color: #edc58e;
  background: rgba(179, 117, 34, 0.1);
  font-size: 11px;
  line-height: 1.5;
`

export const TrackTable = styled.div`
  display: grid;
  width: 100%;
`

export const TrackHeader = styled.div`
  display: grid;
  min-height: 34px;
  align-items: center;
  grid-template-columns: 34px minmax(150px, 1fr) 86px 30px;
  gap: 11px;
  padding: 0 10px;
  border-bottom: 1px solid #303035;
  color: #898990;
  font-size: 10px;
  letter-spacing: 0.04em;

  & > span:first-child {
    text-align: center;
  }
  & > span:nth-child(3) {
    text-align: right;
  }

  @media (max-width: 850px) {
    grid-template-columns: 28px minmax(125px, 1fr) 78px 30px;
  }

  @media (max-width: 460px) {
    grid-template-columns: 24px minmax(80px, 1fr) 56px 27px;
    gap: 6px;
    padding: 0 6px;
  }
`

export const TrackRow = styled.div`
  display: grid;
  min-height: 59px;
  align-items: center;
  grid-template-columns: 34px minmax(150px, 1fr) 86px 30px;
  gap: 11px;
  padding: 0 10px;
  border-radius: 5px;
  color: ${({ $active }) => ($active ? '#dce1e7' : '#a5a5ac')};
  background: transparent;
  cursor: pointer;
  transition: background 120ms ease;

  &:hover, &:focus-visible {
    background: #242428;
  }

  &:hover > button, &:focus-within > button {
    opacity: 1;
  }

  @media (max-width: 850px) {
    grid-template-columns: 28px minmax(125px, 1fr) 78px 30px;
  }

  @media (max-width: 460px) {
    min-height: 55px;
    grid-template-columns: 24px minmax(80px, 1fr) 56px 27px;
    gap: 6px;
    padding: 0 6px;
  }
`

export const TrackNumber = styled.span`
  color: inherit;
  font-size: 12px;
  text-align: center;

  .playing-bars {
    display: inline-flex;
    height: 15px;
    align-items: end;
    gap: 2px;
  }

  .playing-bars i {
    width: 3px;
    border-radius: 2px;
    background: #dce1e7;
    animation: sound 650ms ease-in-out infinite alternate;
  }

  .playing-bars i:nth-child(1) { height: 7px; }
  .playing-bars i:nth-child(2) { height: 14px; animation-delay: 180ms; }
  .playing-bars i:nth-child(3) { height: 10px; animation-delay: 320ms; }

  @keyframes sound {
    to { height: 4px; }
  }
`

export const TrackName = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 11px;

  & > span {
    display: grid;
    min-width: 0;
    gap: 3px;
  }

  strong, small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    color: ${({ $active }) => ($active ? '#dce1e7' : '#f0f0f2')};
    font-size: 12px;
    font-weight: 570;
  }

  small {
    color: #898990;
    font-size: 10px;
  }

  @media (max-width: 460px) {
    gap: 7px;
    & > div {
      width: 31px;
      height: 31px;
    }
    strong {
      font-size: 11px;
    }
  }
`

export const TrackArt = styled.div`
  display: grid;
  width: ${({ $large }) => ($large ? '54px' : '38px')};
  height: ${({ $large }) => ($large ? '54px' : '38px')};
  flex: 0 0 auto;
  place-items: center;
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.92);
  background: ${({ $tone }) => coverTone($tone)};
`

export const TrackDuration = styled.span`
  color: #a4a4ab;
  font-size: 11px;
  text-align: right;
`

export const TrackMore = styled.button`
  display: grid;
  width: 29px;
  height: 29px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #a4a4ab;
  background: transparent;
  opacity: 0;
  cursor: pointer;

  &:hover {
    color: #fff;
    background: #37373d;
  }

  @media (hover: none) {
    opacity: 1;
  }
`

export const EmptyState = styled.div`
  display: flex;
  min-height: 250px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 25px 12px 55px;
  text-align: center;

  h2 {
    margin: 17px 0 7px;
    color: #f1f1f3;
    font-size: 17px;
    font-weight: 650;
    letter-spacing: -0.02em;
  }

  p {
    max-width: 330px;
    margin: 0;
    color: #96969e;
    font-size: 11px;
    line-height: 1.6;
  }
`

export const EmptyIcon = styled.div`
  display: grid;
  width: 54px;
  height: 54px;
  place-items: center;
  border-radius: 17px;
  color: #dce1e7;
  background: rgba(210, 214, 220, 0.1);
`

export const EmptyUpload = styled.button`
  display: flex;
  min-height: 37px;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  padding: 0 15px;
  border: 0;
  border-radius: 999px;
  color: #08130d;
  background: linear-gradient(145deg, #eef0f2, #a4abb3);
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #e2e5e9;
  }
`

export const PlayerBar = styled.footer`
  display: grid;
  min-width: 0;
  align-items: center;
  grid-column: 1 / -1;
  grid-row: 2;
  grid-template-columns: minmax(170px, 1fr) minmax(250px, 1.2fr) minmax(130px, 1fr);
  gap: 16px;
  padding: 0 17px;
  border: 1px solid #242428;
  border-radius: 9px;
  background: #111114;

  @media (max-width: 720px) {
    grid-template-columns: minmax(120px, 1fr) minmax(200px, 1.4fr) 95px;
    gap: 8px;
    padding: 0 10px;
  }

  @media (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr) 170px;
    gap: 8px;
    padding: 0 8px;
  }
`

export const NowPlaying = styled.div`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 11px;

  & > span {
    display: grid;
    min-width: 0;
    gap: 4px;
  }

  strong, small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  strong {
    color: #f1f1f3;
    font-size: 11px;
    font-weight: 600;
  }

  small {
    color: #929299;
    font-size: 10px;
  }

  @media (max-width: 520px) {
    gap: 7px;
    ${TrackArt} {
      width: 42px;
      height: 42px;
    }
    strong {
      font-size: 10px;
    }
    small {
      font-size: 9px;
    }
  }
`

export const PlayerControls = styled.div`
  display: grid;
  align-content: center;
  gap: 5px;
`

export const ControlButtons = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 1.6vw, 19px);

  @media (max-width: 360px) {
    gap: 7px;

    button:first-child,
    button:last-child {
      display: none;
    }
  }
`

export const ControlButton = styled.button`
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 0;
  color: ${({ $active }) => ($active ? '#dce1e7' : '#a3a3aa')};
  background: transparent;
  cursor: pointer;

  &:hover {
    color: #fff;
  }

  @media (max-width: 520px) {
    width: 20px;
    height: 20px;
    svg {
      width: 15px;
      height: 15px;
    }
  }
`

export const MainPlayButton = styled.button`
  display: grid;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #101013;
  background: #f5f5f6;
  cursor: pointer;

  &:hover {
    transform: scale(1.06);
    background: #fff;
  }

  @media (max-width: 520px) {
    width: 29px;
    height: 29px;
  }
`

export const ProgressRow = styled.div`
  display: grid;
  grid-template-columns: 29px minmax(0, 1fr) 29px;
  align-items: center;
  gap: 8px;
  color: #929299;
  font-size: 9px;

  span:last-child {
    text-align: right;
  }
`

export const RangeInput = styled.input`
  ${rangeTrack}
  min-width: 0;
  margin: 0;
  border: 0;

  &:disabled {
    cursor: default;
    opacity: 0.45;
  }
`

export const VolumeControl = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 9px;
  color: #a4a4ab;

  ${RangeInput} {
    max-width: 112px;
  }

  @media (max-width: 520px) {
    display: none;
  }
`

export const MenuBackdrop = styled.div`
  position: fixed;
  z-index: 30;
  inset: 0;
`

export const ContextMenu = styled.div`
  position: fixed;
  z-index: 31;
  width: 238px;
  max-height: min(340px, calc(100vh - 24px));
  overflow: auto;
  padding: 7px;
  border: 1px solid #38383e;
  border-radius: 8px;
  background: #252529;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.48);
`

export const ContextTitle = styled.div`
  padding: 9px 9px 8px;
  color: #aaaab1;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`

export const ContextItem = styled.button`
  display: flex;
  width: 100%;
  min-height: 40px;
  align-items: center;
  gap: 9px;
  padding: 5px 8px;
  border: 0;
  border-radius: 5px;
  color: ${({ $danger }) => ($danger ? '#f09a9a' : '#e7e7ea')};
  background: transparent;
  text-align: left;
  font-size: 11px;
  cursor: pointer;

  &:hover {
    background: ${({ $danger }) => ($danger ? 'rgba(190, 75, 75, .16)' : '#38383e')};
  }

  & > span {
    overflow: hidden;
    flex: 1;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  & > svg:last-child {
    color: ${({ $danger }) => ($danger ? 'inherit' : '#dce1e7')};
  }
`

export const ContextHint = styled.div`
  padding: 7px 9px 12px;
  color: #9c9ca3;
  font-size: 11px;
`

export const ContextDivider = styled.div`
  height: 1px;
  margin: 5px 4px;
  background: #3a3a40;
`

export const ModalBackdrop = styled.div`
  position: fixed;
  z-index: 40;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 18px;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(3px);
`

export const NewsPage = styled.section`
  width: min(100%, 860px);
  margin: 18px auto;
`

export const NewsHeader = styled.header`
  margin-bottom: 24px;

  > span {
    color: #aeb4bc;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  h1 {
    margin: 8px 0;
    color: #f5f5f6;
    font-size: clamp(26px, 4vw, 36px);
    letter-spacing: -0.04em;
  }

  p {
    margin: 0;
    color: #a4a4ac;
    font-size: 13px;
    line-height: 1.6;
  }
`

export const CurrentVersion = styled.div`
  display: inline-flex;
  margin-top: 13px;
  padding: 7px 10px;
  border: 1px solid #3c3c43;
  border-radius: 999px;
  color: #d7dbe1;
  background: #202024;
  font-size: 11px;
  font-weight: 650;
`

export const NewsList = styled.div`
  display: grid;
  gap: 12px;
`

export const NewsArticle = styled.article`
  position: relative;
  padding: 20px;
  border: 1px solid #33333a;
  border-radius: 8px;
  background: linear-gradient(135deg, rgba(205, 211, 219, 0.06), transparent 70%), #19191d;

  h2 {
    margin: 15px 0 8px;
    color: #f2f2f4;
    font-size: 18px;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    color: #b2b2ba;
    font-size: 13px;
    line-height: 1.65;
  }

  @media (max-width: 460px) {
    padding: 16px;
  }
`

export const NewsArticleMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #85858e;
  font-size: 10px;
`

export const NewsVersion = styled.span`
  padding: 5px 8px;
  border: 1px solid #46464d;
  border-radius: 999px;
  color: #d7dbe1;
  background: #242428;
  font-weight: 650;
`

export const PlaylistModal = styled.form`
  position: relative;
  width: min(100%, 410px);
  padding: 32px;
  border: 1px solid #33333a;
  border-radius: 12px;
  background: #1a1a1e;
  box-shadow: 0 22px 65px rgba(0, 0, 0, 0.55);

  h2 {
    margin: 18px 0 7px;
    color: #f5f5f6;
    font-size: 23px;
    letter-spacing: -0.04em;
  }

  p {
    margin: 0 0 23px;
    color: #a4a4ac;
    font-size: 12px;
    line-height: 1.5;
  }

  label:not([for="playlist-cover"]) {
    display: block;
    margin-bottom: 7px;
    color: #dddde1;
    font-size: 11px;
    font-weight: 600;
  }

  @media (max-width: 460px) {
    padding: 25px 21px;
  }
`

export const ModalClose = styled.button`
  position: absolute;
  top: 13px;
  right: 13px;
  display: grid;
  width: 32px;
  height: 32px;
  place-items: center;
  border: 0;
  border-radius: 50%;
  color: #aaaab1;
  background: transparent;
  cursor: pointer;

  &:hover {
    color: #fff;
    background: #303035;
  }
`

export const ModalIcon = styled.div`
  display: grid;
  width: 45px;
  height: 45px;
  place-items: center;
  border-radius: 12px;
  color: ${({ $danger }) => ($danger ? '#ff9a9a' : '#0b130e')};
  background: ${({ $danger }) => ($danger ? 'rgba(222, 82, 82, .15)' : 'linear-gradient(145deg, #eef0f2, #a4abb3)')};
`

export const ConfirmModal = styled.div`
  position: relative;
  width: min(100%, 410px);
  padding: 30px;
  border: 1px solid #33333a;
  border-radius: 12px;
  background: #1a1a1e;
  box-shadow: 0 22px 65px rgba(0, 0, 0, 0.55);

  h2 {
    margin: 18px 0 7px;
    color: #f5f5f6;
    font-size: 22px;
    letter-spacing: -0.04em;
  }

  p {
    margin: 0;
    color: #a4a4ac;
    font-size: 12px;
    line-height: 1.55;
    overflow-wrap: anywhere;
  }
`

export const ConfirmActions = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 24px;
`

export const CancelButton = styled.button`
  min-height: 40px;
  border: 1px solid #4a4a51;
  border-radius: 999px;
  color: #ededf0;
  background: transparent;
  font-size: 12px;
  font-weight: 650;
  cursor: pointer;

  &:hover {
    background: #303035;
  }
`

export const DangerButton = styled.button`
  min-height: 40px;
  border: 0;
  border-radius: 999px;
  color: #fff;
  background: #b94b50;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #d45b60;
  }
`

export const PlaylistNameInput = styled.input`
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 1px solid #4a4a51;
  border-radius: 5px;
  color: #f4f4f6;
  background: #29292e;
  font-size: 12px;

  &::placeholder {
    color: #777780;
  }

  &:focus {
    border-color: #dce1e7;
    outline: 0;
  }
`

export const CoverPicker = styled.label`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 15px 0 0;
  padding: 8px;
  border: 1px solid #3b3b42;
  border-radius: 7px;
  color: #d7d7dc;
  background: #242428;
  font-size: 11px;
  cursor: pointer;
  transition: background 120ms ease;

  &:hover {
    background: #303035;
  }
`

export const CoverPreview = styled.div`
  display: grid;
  width: 54px;
  height: 54px;
  flex: 0 0 auto;
  place-items: center;
  overflow: hidden;
  border-radius: 5px;
  color: #aeb3ba;
  background: #36363c;
`

export const CreateButton = styled.button`
  width: 100%;
  min-height: 43px;
  margin-top: 16px;
  border: 0;
  border-radius: 999px;
  color: #09130d;
  background: linear-gradient(145deg, #eef0f2, #a4abb3);
  font-size: 12px;
  font-weight: 720;
  cursor: pointer;
  transition: transform 120ms ease, background 120ms ease;

  &:hover:not(:disabled) {
    transform: scale(1.015);
    background: #e2e5e9;
  }

  &:disabled {
    color: #6b7770;
    background: #2c4035;
    cursor: not-allowed;
  }
`
