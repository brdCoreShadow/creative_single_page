import styled from "@emotion/styled";

export const NavMenuCon = styled.div`
  width: 57%;

  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  padding-top: 58px;
  padding-bottom: 58px;

  background-color: #f94f4f;
`;

export const NavList = styled.ul`
  display: flex;
  flex-direction: row;
  align-items: center;

  margin-right: 28px;

  & > li {
    &:not(:last-of-type) {
      margin-right: 20px;
    }

    & > a{
        font-size: 15px;
        line-height: 2.13;

        color: #fff;
    }
  }
`;

export const NavBtn = styled.button`
padding-top: 22px;
padding-bottom: 22px;
padding-left: 18px;
padding-right: 18px;

font-size: 16px;
font-weight: 800;

color: #fff;

background-color: #191921;
`