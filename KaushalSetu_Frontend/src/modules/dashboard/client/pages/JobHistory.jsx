import { useJobHistory } from "../hooks/useJobHistory";
import { Container, Row, Col, Card, Badge, Spinner, Table } from "react-bootstrap";

const STATUS_BADGE = {
  OPEN: "primary", IN_PROGRESS: "warning", COMPLETED: "success", CANCELLED: "secondary", EXPIRED: "secondary",
};

const JobHistory = () => {
  const { jobs, applications, payments, loading, error } = useJobHistory();

  const totalSpent = payments
    .filter(p => p.status === "PAID")
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const closedEngagements = applications.filter(a => a.status === "CLOSED" || a.status === "PAID");

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <Spinner animation="border" variant="primary" />
      </div>
    );
  }

  return (
    <div className="bg-light min-vh-100 py-5">
      <Container>
        <h2 className="fw-bold text-dark mb-1">Job History & Records</h2>
        <p className="text-muted mb-4">Every job you've posted, hired for, and paid — in one place.</p>

        {error && <div className="alert alert-danger">{error}</div>}

        {/* Summary Cards */}
        <Row className="g-4 mb-4">
          <Col md={4}>
            <Card className="border-0 shadow-sm rounded-4 text-white h-100" style={{ background: "#0f172a" }}>
              <Card.Body className="text-center p-4">
                <h6 className="text-warning fw-bold text-uppercase small">Total Jobs Posted</h6>
                <h2 className="fw-bold mb-0">{jobs.length}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <Card.Body className="text-center p-4">
                <h6 className="text-muted fw-bold text-uppercase small">Total Spent</h6>
                <h2 className="fw-bold text-success mb-0">₹{totalSpent.toLocaleString('en-IN')}</h2>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="border-0 shadow-sm rounded-4 h-100">
              <Card.Body className="text-center p-4">
                <h6 className="text-muted fw-bold text-uppercase small">Jobs Closed</h6>
                <h2 className="fw-bold text-dark mb-0">{closedEngagements.length}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Job Postings */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Header className="bg-white fw-bold py-3">Job Postings</Card.Header>
          <Card.Body className="p-0">
            {jobs.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">No jobs posted yet.</p>
            ) : (
              <Table hover className="mb-0 align-middle">
                <thead className="bg-light small text-muted text-uppercase">
                  <tr><th className="ps-4">Title</th><th>Category</th><th>Posted</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job.jobId}>
                      <td className="ps-4 fw-semibold">{job.title}</td>
                      <td>{job.category}</td>
                      <td className="text-muted small">{new Date(job.createdAt).toLocaleDateString('en-IN')}</td>
                      <td><Badge bg={STATUS_BADGE[job.status] || "secondary"}>{job.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>

        {/* Payment History */}
        <Card className="border-0 shadow-sm rounded-4 mb-4">
          <Card.Header className="bg-white fw-bold py-3">Payment History</Card.Header>
          <Card.Body className="p-0">
            {payments.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">No payments made yet.</p>
            ) : (
              <Table hover className="mb-0 align-middle">
                <thead className="bg-light small text-muted text-uppercase">
                  <tr><th className="ps-4">Job</th><th>Worker</th><th>Amount</th><th>Status</th><th>Paid On</th></tr>
                </thead>
                <tbody>
                  {payments.map(p => (
                    <tr key={p.paymentId}>
                      <td className="ps-4 fw-semibold">{p.jobTitle}</td>
                      <td>{p.workerName}</td>
                      <td className="fw-bold text-success">₹{p.amount}</td>
                      <td><Badge bg={p.status === "PAID" ? "success" : "warning"} text={p.status === "PAID" ? undefined : "dark"}>{p.status}</Badge></td>
                      <td className="text-muted small">{p.paidAt ? new Date(p.paidAt).toLocaleDateString('en-IN') : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>

        {/* Closed Engagements */}
        <Card className="border-0 shadow-sm rounded-4">
          <Card.Header className="bg-white fw-bold py-3">Completed & Closed Jobs</Card.Header>
          <Card.Body className="p-0">
            {closedEngagements.length === 0 ? (
              <p className="text-muted text-center py-4 mb-0">No closed jobs yet.</p>
            ) : (
              <Table hover className="mb-0 align-middle">
                <thead className="bg-light small text-muted text-uppercase">
                  <tr><th className="ps-4">Job</th><th>Worker</th><th>Amount</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {closedEngagements.map(a => (
                    <tr key={a.applicationId}>
                      <td className="ps-4 fw-semibold">{a.jobTitle}</td>
                      <td>{a.workerName}</td>
                      <td className="fw-bold">₹{a.estimatedBudget}</td>
                      <td><Badge bg={a.status === "CLOSED" ? "secondary" : "dark"}>{a.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default JobHistory;
