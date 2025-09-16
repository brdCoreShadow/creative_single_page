import * as SC from "./NavMenuStyled"

const NavMenu:React.FC = () => {
  return (
    <SC.NavMenuCon>
      <SC.NavList>
        <li>
            <a href="#">About</a>
        </li>
        <li>
            <a href="#">Service</a>
        </li>
        <li>
            <a href="#">Projects</a>
        </li>
      </SC.NavList>
      <SC.NavBtn type="button">Schedule a call</SC.NavBtn>
    </SC.NavMenuCon>
  );
};

export default NavMenu;
