pipeline {
agent any

stages {

stage(&#39;Checkout&#39;) {
steps {
git branch: &#39;main&#39;,
url: &#39;https://gitlab.com/username/DemoApp.git&#39;
}
}

stage(&#39;Build&#39;) {
steps {
sh &#39;mvn clean compile&#39;
}
}

stage(&#39;Test&#39;) {
steps {
sh &#39;mvn test&#39;
}
}

stage(&#39;Package&#39;) {
steps {
sh &#39;mvn package&#39;
}
}

stage(&#39;Deploy&#39;) {
steps {
echo &quot;Application Deployed Successfully&quot;
}
}
}
}
