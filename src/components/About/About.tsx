import ApproachList from "./ApproachList";

import * as SC from "./AboutStyled";

import { useState } from "react";

import forwardBtnPic from "../../assets/images/desktop/icon-arrow-next.svg";
import backBtnPic from "../../assets/images/desktop/icon-arrow-previous.svg";
import slidePicMob1 from "../../assets/images/mobile/image-slide-1.jpg";
import slidePicMob2 from "../../assets/images/mobile/image-slide-2.jpg";
import slidePicMob3 from "../../assets/images/mobile/image-slide-3.jpg";

import slidePicTab1 from "../../assets/images/tablet/image-slide-1.jpg"
import slidePicTab2 from "../../assets/images/tablet/image-slide-2.jpg"
import slidePicTab3 from "../../assets/images/tablet/image-slide-3.jpg";

import slidePicDesk1 from "../../assets/images/desktop/image-slide-1.jpg"
import slidePicDesk2 from "../../assets/images/desktop/image-slide-2.jpg"
import slidePicDesk3 from "../../assets/images/desktop/image-slide-3.jpg"

import strategicPicMob from "../../assets/images/mobile/image-strategic.jpg";
import strategicPicTab from "../../assets/images/tablet/image-strategic.jpg";
import { useScreenSize } from "@/hooks/useScreenSize";

const About: React.FC = () => {
  const [slide, setSlide] = useState(1);

  const { isTablet, isMobile, isDesktop } = useScreenSize();


const handleSlide = () => {

if (isTablet && slide == 1){
    return slidePicTab1
} else if (isTablet && slide == 2){
    return slidePicTab2
} else if (isTablet && slide == 3){
    return slidePicTab3
} else if (isMobile && slide ==1 ) {
    return slidePicMob1
} else if (isMobile && slide == 2){
    return slidePicMob2
} else if (isMobile && slide == 3){
    return slidePicMob3
} else if (isDesktop && slide == 1){
    return slidePicDesk1
} else if (isDesktop && slide == 2){
    return slidePicDesk2
} else {
    return slidePicDesk3;
}

}

  const handleNextSlide = () => {
    if (slide < 3) {
      setSlide((prev) => prev + 1);
    } else {
      setSlide(1);
    }
  };

  const handlePrevSlide = () => {
    if (slide > 1) {
      setSlide((prev) => prev - 1);
    } else {
      setSlide(3);
    }
  };

  const project = [
    {
      id: 1,
      title: "Lean Product Roadmap",
      date: "2019 Project",
      product: "Brand naming & guidelines",
    },
    {
      id: 2,
      title: "New Majestic Hotel",
      date: "2018 Project",
      product: "Brand identity & merchandise",
    },
    {
      id: 3,
      title: "Crypto Dashboard",
      date: "2016 Project",
      product: "Brand identity & web design",
    },
  ];

  return (
    <SC.AboutList>
      <li>
        <SC.StrategicPicThumb>
          <img
            src={isTablet ? strategicPicTab : strategicPicMob}
            alt="strategic"
          />
        </SC.StrategicPicThumb>
        <SC.StrategicContent>
          <h3>
            <span>Design</span> is strategic.
          </h3>
          <p>
            “A well-crafted design strategy consistently produces desired
            outcomes and brand awareness. We are firm believers that success
            lies in creative collaboration with our clients.”
          </p>
          <button>Schedule a Call</button>
        </SC.StrategicContent>
      </li>
      <li>
        <div></div>
        <SC.ApproachTitleCon>
          <h3>Our approach for creating a winning brand</h3>
        </SC.ApproachTitleCon>
        <ApproachList />
      </li>
      <li>
        <SC.PicCon>
          <SC.PicThumb>
            <img
              src={
                handleSlide()
              }
              alt="pic"
            />
          </SC.PicThumb>
          <SC.PicConContent>
            <h3>
              {slide === 1
                ? project[0].title
                : slide === 2
                ? project[1].title
                : project[2].title}
            </h3>
            <p>
              {slide === 1
                ? project[0].date
                : slide === 2
                ? project[1].date
                : project[2].date}
            </p>
          </SC.PicConContent>
        </SC.PicCon>
        <SC.SliderCon>
          <h3>
            {" "}
            {slide === 1
              ? project[0].product
              : slide === 2
              ? project[1].product
              : project[2].product}
          </h3>
          <SC.SliderBtnCon>
            <button type="button" onClick={handlePrevSlide}>
              <img src={backBtnPic} alt="prev" />
            </button>
            <button type="button" onClick={handleNextSlide}>
              <img src={forwardBtnPic} alt="next" />
            </button>
          </SC.SliderBtnCon>
        </SC.SliderCon>
      </li>
    </SC.AboutList>
  );
};

export default About;
