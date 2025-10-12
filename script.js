function a1() {
      const div = document.getElementById("a1");

      if (div.innerHTML.trim() !== "") {
        div.innerHTML = "";
      } 
      
      else {
        div.innerHTML = `
          <hr>
          <p>
            JavaScript Events are actions or occurrences that happen in the browser.
            They can be triggered by various user interactions or by the browser itself.
            For example: mouse click, mouse hover, keyboard press, etc.
          </p>
          <hr>`;
      }
    }
function a2() {
      const div = document.getElementById("a2");

      if (div.innerHTML.trim() !== "") {
        div.innerHTML = "";
      } 
      
      else {
        div.innerHTML = `
          <hr>

<p><b>Inline Event Handling:</b> You define the event handler directly in the HTML tag using an attribute like <code>onclick</code>, <code>onchange</code>, etc.</p>

<h5>Example:<br>
<code>
&lt;button onclick="alert('Button clicked!')"&gt;Click Me&lt;/button&gt;
</code>
</h5>
<p><b>DOM Property Method:</b> You select an element in JavaScript and assign a function to its event property (like <code>onclick</code>, <code>onmouseover</code>, etc.).</p>

<h5>Example:<br>
&lt;button id="btn"&gt;Click Me&lt;/button&gt;

&lt;script&gt;
  const btn = document.getElementById("btn");
  btn.onclick = function() {
    alert("Button clicked!");
  };
&lt;/script&gt;
</code>
</h5>
<p><b>addEventListener Method:</b> You attach one or multiple event listeners to an element using the <code>addEventListener()</code> method.</p>

<h5>Example:<br>
<code>
&lt;button id="btn"&gt;Click Me&lt;/button&gt;

&lt;script&gt;
  const btn = document.getElementById("btn");

  btn.addEventListener("click", () =&gt; {
    alert("Clicked once!");
  });

  btn.addEventListener("click", () =&gt; {
    console.log("Another handler!");
  });
&lt;/script&gt;
</code>
</h5>
<hr>
`;
      }
    }
function a3()
{
    const div = document.getElementById("a3");
     if (div.innerHTML.trim() !== "") {
        div.innerHTML = "";
      } 
      
      else {
        div.innerHTML = `
          <hr>
          <table border="1" cellpadding="8" cellspacing="0">
  <thead>
    <tr>
      <th>Aspect</th>
      <th>Inline Event Handling</th>
      <th>Using addEventListener()</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Definition</td>
      <td>Attaching an event handler directly in the HTML element using attributes like <code>onclick</code>, <code>onmouseover</code>, etc.</td>
      <td>Attaching event handlers via JavaScript using the <code>addEventListener()</code> method on a DOM element.</td>
    </tr>
    <tr>
      <td>Multiple Handlers</td>
      <td>Only one handler per event can be attached. Adding another overwrites the previous one.</td>
      <td>Multiple handlers can be attached to the same event on the same element without overwriting.</td>
    </tr>
    <tr>
      <td>Separation of Concerns</td>
      <td>Mixes HTML and JavaScript, reducing maintainability.</td>
      <td>Keeps JavaScript separate from HTML, improving code structure and maintainability.</td>
    </tr>
    <tr>
      <td>Flexibility</td>
      <td>Less flexible; hard to add or remove dynamically.</td>
      <td>More flexible; you can add, remove, or control events dynamically.</td>
    </tr>
    <tr>
      <td>Browser Support</td>
      <td>Supported by all browsers, even very old ones.</td>
      <td>Supported by all modern browsers; works consistently.</td>
    </tr>
  </tbody>
</table>

          <hr>`;
      }
}
function a4() {
  const div = document.getElementById("a4");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Keyboard Events in JavaScript</h4>
      <p>Keyboard events occur when a user interacts with the keyboard. Common events:</p>

      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Event Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>keydown</td>
            <td>Triggered when a key is pressed down.</td>
          </tr>
          <tr>
            <td>keypress</td>
            <td>Triggered when a character key is pressed. (Deprecated)</td>
          </tr>
          <tr>
            <td>keyup</td>
            <td>Triggered when a key is released.</td>
          </tr>
        </tbody>
      </table>

      <h5>Example:<br>
      <code>
&lt;input type="text" id="input1" placeholder="Type something"&gt;

&lt;script&gt;
const input = document.getElementById("input1");
input.addEventListener("keydown", function(event) {
  console.log("Key pressed: " + event.key);
});
&lt;/script&gt;
      </code></h5>
      <hr>

      <h5>Example:<br>
      <code>
&lt;input type="text" id="input2" placeholder="Press Enter"&gt;

&lt;script&gt;
const input2 = document.getElementById("input2");
input2.addEventListener("keydown", function(event) {
  if(event.key === "Enter") {
    alert("You pressed Enter!");
  }
});
&lt;/script&gt;
      </code>
      </h5>
      <hr>
    `;
  }
}

function a5() {
  const div = document.getElementById("a5");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Mouse Events in JavaScript</h4>
      <p>Mouse events occur when the user interacts with a mouse. Common events:</p>

      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Event Type</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>click</td>
            <td>Triggered when the mouse button is clicked.</td>
          </tr>
          <tr>
            <td>dblclick</td>
            <td>Triggered when the mouse button is double-clicked.</td>
          </tr>
          <tr>
            <td>mouseover</td>
            <td>Triggered when the mouse pointer moves over an element.</td>
          </tr>
          <tr>
            <td>mouseout</td>
            <td>Triggered when the mouse pointer moves out of an element.</td>
          </tr>
        </tbody>
      </table>

      <h5>Example:<br>
      <code>
&lt;button id="btnMouse"&gt;Click Me&lt;/button&gt;

&lt;script&gt;
const btn = document.getElementById("btnMouse");
btn.addEventListener("click", function() {
  alert("Button clicked!");
});
&lt;/script&gt;
      </code>
      </h5>
      <hr>
    `;
  }
}

function a6() {
  const div = document.getElementById("a6");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>What is jQuery?</h4>
      <p>jQuery is a fast, small, and feature-rich JavaScript library. It simplifies DOM traversal, event handling, animation, and Ajax.</p>

      <h5>Why use jQuery?</h5>
      <ul>
        <li>Easier DOM manipulation</li>
        <li>Cross-browser compatibility</li>
        <li>Simplifies event handling</li>
        <li>Provides many ready-made functions</li>
      </ul>
      <hr>
    `;
  }
}
function a7() {
  const div = document.getElementById("a7");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>How to include jQuery in a webpage</h4>

      <h5>Example:<br>
      <code>
&lt;script src="https://code.jquery.com/jquery-3.7.1.min.js"&gt;&lt;/script&gt;
      </code>
    </h5>
      <h5>Example (local file):<br>
      <code>
&lt;script src="jquery-3.7.1.min.js"&gt;&lt;/script&gt;
      </code>
      </h5>
      <hr>
    `;
  }
}

function a8() {
  const div = document.getElementById("a8");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Difference between $(document).ready() and window.onload</h4>

      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Aspect</th>
            <th>$(document).ready()</th>
            <th>window.onload</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Execution</td>
            <td>Runs when DOM is fully loaded, before images/resources.</td>
            <td>Runs after the whole page, including images/resources, is loaded.</td>
          </tr>
          <tr>
            <td>Library</td>
            <td>Requires jQuery.</td>
            <td>Native JavaScript.</td>
          </tr>
        </tbody>
      </table>
      <hr>
    `;
  }
}

function a9() {
  const div = document.getElementById("a9");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Selecting elements in jQuery</h4>

      <h5>Example:<br>
      <code>
$("#id")      // Select element by ID
$(".class")   // Select elements by class
$("tag")      // Select elements by tag name
$("div p")    // Select all &lt;p&gt; inside &lt;div&gt;
      </code>
      </h5>
      <hr>
    `;
  }
}

function a10() {
  const div = document.getElementById("a10");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>jQuery Event Handling Methods</h4>

      <ul>
        <li><code>.click()</code> :Attach a click handler.</li>
        <li><code>.submit()</code> : Attach a form submit handler.</li>
        <li><code>.hover()</code> : Attach handler for mouse enter and leave.</li>
        <li><code>.append()</code> : Add content at the end of selected elements.</li>
        <li><code>.prepend()</code> : Add content at the beginning of selected elements.</li>
        <li><code>.before()</code>: Insert content before selected elements.</li>
        <li><code>.after()</code> : Insert content after selected elements.</li>
      </ul>
      <hr>
    `;
  }
}

function a11() {
  const div = document.getElementById("a11");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Difference between jQuery methods</h4>

      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Method</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>.html()</td>
            <td>Get or set HTML content of elements.</td>
          </tr>
          <tr>
            <td>.css()</td>
            <td>Get or set CSS styles.</td>
          </tr>
          <tr>
            <td>.text()</td>
            <td>Get or set text content of elements.</td>
          </tr>
          <tr>
            <td>.val()</td>
            <td>Get or set the value of input elements.</td>
          </tr>
        </tbody>
      </table>
      <hr>
    `;
  }
}

function a12() {
  const div = document.getElementById("a12");
  if (div.innerHTML.trim() !== "") {
    div.innerHTML = "";
  } else {
    div.innerHTML = `
      <hr>
      <h4>Show, Hide, and Toggle elements in jQuery</h4>

      <ul>
        <li><code>.show()</code> : Displays a hidden element.</li>
        <li><code>.hide()</code> : Hides an element.</li>
        <li><code>.toggle()</code> : Toggles visibility of an element.</li>
      </ul>

      <h5>Example:<br>
      <code>
$("#myDiv").hide();   // Hides the div
$("#myDiv").show();   // Shows the div
$("#myDiv").toggle(); // Toggles visibility
      </code>
      </h5>
      <hr>
    `;
  }
}
