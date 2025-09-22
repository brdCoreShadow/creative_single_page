import styled from "@emotion/styled";

import bgHeroPicMob from "../../assets/images/mobile/image-hero.jpg";
import bgHeroPicTab from "../../assets/images/tablet/image-hero.jpg";
import bgHeroPicDesk from "../../assets/images/desktop/image-hero.jpg"

export const HeroCon = styled.div`
  margin-bottom: 96px;

  @media (min-width: 768px) {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 0;
  }
`;

export const BgImgCon = styled.div`
  display: inline-block;

  width: 100%;
  height: 200px;

  margin-bottom: 56px;

  background-image: url(${bgHeroPicMob});

  @media (min-width: 768px) {
    height: 606px;

    margin-bottom: 0;

    background-image: url(${bgHeroPicTab});
    background-size: cover;
  }

  @media (min-width:1280px){
    
    background-image: url(${bgHeroPicDesk});
    background-size: contain;
    background-repeat: no-repeat;
  }
`;

export const HeroContentCon = styled.div`
  padding-left: 24px;
  padding-right: 24px;

  @media (min-width: 768px) {
    display: inline-block;
    width: 100%;

    padding-left: 40px;
  }

  & > h3 {
    margin-bottom: 16px;

    font-size: 40px;
    font-weight: 800;

    @media (min-width: 768px) {
      margin-bottom: 20px;

      font-size: 56px;
    }
  }

  & > p {
    margin-bottom: 40px;

    font-size: 15px;
    line-height: 1.67;

    @media (min-width: 768px){
        margin-bottom: 32px;
    }
  }

  & > button {
    padding-top: 24px;
    padding-bottom: 24px;
    padding-left: 40px;
    padding-right: 40px;

    font-size: 18px;
    font-weight: 800;

    color: #fff;

    background-color: #f94f4f;

    &:hover,
    &:active,
    &:focus {
      cursor: pointer;

      background-color: #ff9393;
    }
  }
`;
