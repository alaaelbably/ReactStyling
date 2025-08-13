import { Accordion, Card, Button, Container, Row, Col } from "react-bootstrap";
const accordionButton = {
    fontWeight: " 700 !important",
};

export default function AccordionWithCards() {
    return (
        <main className="d-flex flex-column min-vh-100">
            <div className="accordion-container flex-grow-1">
                <Container className="py-5">
                    <Accordion defaultActiveKey="0" className="mb-4">
                        <Accordion.Item eventKey="1">
                            <Accordion.Header className="fw-bold">
                                ما هو الاطار التشريعي الحاكم لنظام الاسر البديلة ؟
                            </Accordion.Header>

                            <Accordion.Body>
                                هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة. لقد تم توليد هذا
                                النص من مولد النص العربي، حيث يمكنك أن تولد مثل هذا النص أو غيره من
                                النصوص التي يمكن إضافتها إلى زيادة عدد الحروف التي يولدها التطبيق.
                                إذا كنت تحتاج إلى عدد أكبر من الفقرات يتيح لك مولد النص العربي زيادة
                                عدد الفقرات كما تريد.
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                    <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                            <Accordion.Header>
                                من هو المسئول الاول عن تحديد هوية الطفل المعثور عليه وكيفية تحقيق
                                ذلك ؟
                            </Accordion.Header>
                            <Accordion.Body>
                                <Row>
                                    <Col md={4}>
                                        <Card className="mb-3">
                                            <Card.Body className="text-center">
                                                <Card.Title className="text-start fs-6 py-1">
                                                    المسئول ١
                                                </Card.Title>
                                                <Card.Text className="custom-card-text">
                                                    هذا النص هو مثال لنص يمكن أن يستبدل في نفس
                                                    المساحة. لقد تم توليد هذا النص من مولد النص
                                                    العربي، حيث يمكنك أن تولد مثل هذا النص أو غيره
                                                    من النصوص التي يمكن إضافتها إلى زيادة عدد الحروف
                                                    التي يولدها التطبيق.{" "}
                                                </Card.Text>
                                                <Button className="register-btn">
                                                    <i className="bi bi-person pe-2"></i>
                                                    تسجيل
                                                </Button>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={4}>
                                        <Card className="mb-3">
                                            <Card.Body className="text-center">
                                                <Card.Title className="text-start fs-6 py-1">
                                                    المسئول ١
                                                </Card.Title>
                                                <Card.Text className="custom-card-text">
                                                    هذا النص هو مثال لنص يمكن أن يستبدل في نفس
                                                    المساحة. لقد تم توليد هذا النص من مولد النص
                                                    العربي، حيث يمكنك أن تولد مثل هذا النص أو غيره
                                                    من النصوص التي يمكن إضافتها إلى زيادة عدد الحروف
                                                    التي يولدها التطبيق.{" "}
                                                </Card.Text>
                                                <Button className="register-btn">
                                                    <i className="bi bi-person pe-2"></i>
                                                    تسجيل
                                                </Button>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                    <Col md={4}>
                                        <Card className="mb-3">
                                            <Card.Body className="text-center">
                                                <Card.Title className="text-start fs-6 py-1">
                                                    المسئول ١
                                                </Card.Title>
                                                <Card.Text className="custom-card-text">
                                                    هذا النص هو مثال لنص يمكن أن يستبدل في نفس
                                                    المساحة. لقد تم توليد هذا النص من مولد النص
                                                    العربي، حيث يمكنك أن تولد مثل هذا النص أو غيره
                                                    من النصوص التي يمكن إضافتها إلى زيادة عدد الحروف
                                                    التي يولدها التطبيق.{" "}
                                                </Card.Text>
                                                <Button className="register-btn">
                                                    <i className="bi bi-person pe-2"></i>
                                                    تسجيل
                                                </Button>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                </Row>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Container>
            </div>

            <footer className="bg-dark text-light pt-5 pb-3 ">
                <Container>
                    <Row>
                        <Col md={3} sm={6} className="mb-4">
                            <h5 className="fw-bold">جمهورية مصر العربية </h5>
                            <ul className="list-unstyled">
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        وزارة التضامن الاجتماعي{" "}
                                    </a>
                                </li>
                            </ul>
                        </Col>
                        <Col md={2} sm={6} className="mb-4">
                            <h5 className="fw-bold">الخدمات الأكثر طلبا</h5>
                            <ul className="list-unstyled">
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        خدمات السجل المدني
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        خدمات الجوازات
                                    </a>
                                </li>
                            </ul>
                        </Col>

                        <Col md={2} sm={6} className="mb-4">
                            <h5 className="fw-bold">الدعم والمساعدة</h5>
                            <ul className="list-unstyled">
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        الأسئلة الشائعة
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        الشكاوى والمقترحات
                                    </a>
                                </li>
                            </ul>
                        </Col>

                        <Col md={2} sm={6} className="mb-4">
                            <h5 className="fw-bold">المزيد</h5>
                            <ul className="list-unstyled">
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        سياسة الخصوصية
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        حقوق الطبع النشر
                                    </a>
                                </li>
                            </ul>
                        </Col>
                        <Col md={2} sm={6} className="mb-4">
                            <h5 className="fw-bold">تواصل معنا</h5>
                            <ul className="list-unstyled">
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        ١٩ ش المراغي - العجوزة - الجيزة
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-secondary text-decoration-none">
                                        الخط الساخن لخدمات مميزة: 19828
                                    </a>
                                </li>
                            </ul>
                        </Col>
                    </Row>
                </Container>
            </footer>
        </main>
    );
}
