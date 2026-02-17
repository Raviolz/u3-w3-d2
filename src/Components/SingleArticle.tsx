import Card from "react-bootstrap/Card"
import type { Article } from "../Types"

interface SingleArticleProps {
  article: Article
}

const SingleArticle = function (props: SingleArticleProps) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={props.article.image_url} />
      <Card.Body className="bg-dark text-white d-flex flex-column">
        <Card.Title>{props.article.title}</Card.Title>
        <Card.Text>{props.article.summary}</Card.Text>
        <Card.Text>Data di pubblicazione: {props.article.published_at}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default SingleArticle
