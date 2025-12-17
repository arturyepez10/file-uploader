// import { Initial } from "./initial";

import { Container } from "../components/container";
import { TitleHeader } from "../components/stepper/title";

export default function MainContent() {
  return (
    <>
      {/* <Initial /> */}
      <Container>
        <TitleHeader state="starting" />
      </Container>
    </>
  );
}
