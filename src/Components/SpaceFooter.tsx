import { Col, Container, Row } from "react-bootstrap"

const SpaceFooter = function () {
  return (
    <>
      <Container>
        <Row className="d-flex justify-content-center">
          <Col className="text-white text-center">
            <p>All rights reserved ©</p>
            <p>Follow us on : </p>
            <div className="">
              <i className="bi bi-whatsapp text-white mx-2"></i> <i className="bi bi-instagram mx-2"></i>
              <i className="bi bi-facebook mx-2"></i>
              <i className="bi bi-twitter-x mx-2"></i>
              <i className="bi bi-twitch mx-2"></i>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  )
}
export default SpaceFooter
