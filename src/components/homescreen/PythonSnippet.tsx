export function PythonSnippet() {
  return (
    <figure className="eng-code-sheet" aria-label="Python intelligence class code illustration">
      <div className="eng-code-sheet__label mono">PYTHON / WORKSPACE</div>
      <pre className="eng-code-sheet__pre">
        <code>
          <span className="code-line">
            <span className="tok-kw">class</span> <span className="tok-cls">Intelligence</span>:
          </span>
          <span className="code-line">
            {'    '}
            <span className="tok-kw">def</span> <span className="tok-fn">__init__</span>(
            <span className="tok-param">self</span>, data):
          </span>
          <span className="code-line code-line--pulse">
            {'        '}
            <span className="tok-param">self</span>.features ={' '}
            <span className="tok-fn">extract</span>(data)
          </span>
          <span className="code-line">
            {'\n    '}
            <span className="tok-kw">def</span> <span className="tok-fn">predict</span>(
            <span className="tok-param">self</span>):
          </span>
          <span className="code-line">
            {'        '}
            <span className="tok-kw">return</span> model.<span className="tok-fn">predict</span>(
            <span className="tok-param">self</span>.features)
            <span className="code-cursor" aria-hidden="true" />
          </span>
        </code>
      </pre>
    </figure>
  );
}
