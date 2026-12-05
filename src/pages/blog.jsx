import { Component } from "react"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import "./blog.css"

import 'katex/dist/katex.min.css'
import {
  useParams
} from "react-router-dom";

function withParams(Component) {
    return props => <Component {...props} params={useParams()} />;
}

class Blog extends Component {
    constructor(props) {
        super(props);
        this.state = {
            text: ''
        }
    }
    componentDidMount(){
        import(`../blogs/${this.props.params.id}.md?url`)
            .then(module => fetch(module.default))
            .then(resp => resp.text())
            .then(data => this.setState({text: data}))
            .catch(err => console.log(err))
    }

    render() {
        return (
            <div className="page blog-container">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>{this.state.text}</ReactMarkdown>
            </div>
        )
    }
}

export default withParams(Blog);