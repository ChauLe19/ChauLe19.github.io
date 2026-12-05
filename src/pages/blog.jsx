import { Component } from "react"
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import "./blog.css"

import 'katex/dist/katex.min.css'
import { useParams } from "react-router-dom";
import BlogsList from "./blogs.json";

function withParams(Component) {
    return props => <Component {...props} params={useParams()} />;
}

class Blog extends Component {
    constructor(props) {
        super(props);
        this.state = {
            text: '',
            loading: true
        }
    }
    componentDidMount(){
        const blog = BlogsList.find(b => b.slug === this.props.params.slug);
        const title = blog ? blog["blog-title"] : this.props.params.slug;
        import(`../blogs/${title}.md?url`)
            .then(module => fetch(module.default))
            .then(resp => resp.text())
            .then(data => this.setState({text: data, loading: false}))
            .catch(err => { console.log(err); this.setState({loading: false}); })
    }

    render() {
        if (this.state.loading) {
            return (
                <div className="page blog-container blog-skeleton">
                    <div className="skeleton-line wide" />
                    <div className="skeleton-line medium" />
                    <div className="skeleton-line" />
                    <div className="skeleton-line" />
                    <div className="skeleton-line short" />
                </div>
            )
        }
        return (
            <div className="page blog-container">
                <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>{this.state.text}</ReactMarkdown>
            </div>
        )
    }
}

export default withParams(Blog);