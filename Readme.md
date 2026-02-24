1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
answer : There is so many diference between  getElementById, getElementsByClassName, and querySelector.You use the method getElementById() to find a single HTML element using its ID. Because IDs are unique, this method can only yield one result. However, if you want to locate multiple elements by their class name, you would use the method getElementsByClassName(). The latter method will return an HTMLCollection of all the matching elements that look like arrays, but they are not actual arrays.
 
Similarly, use the method querySelector() to locate the first element that matches a specific CSS selector.Selectors may include ID, class, tag, or other valid CSS selectors. And to find all the elements that match a CSS selector, you would use the method querySelectorAll(), which produces a NodeList that has access to methods such as forEach(). The biggest difference between these methods is in relation to how the elements are selected from the collection and what the collection is returned as.


Example:




Example:
2. How do you create and insert a new element into the DOM?
answer : To create and insert a new element into the DOM, first we use document.createElement() to create the element. After creating it, we can add text, class, id, or attributes to it. Then we insert it into the webpage using methods like appendChild(), append(), or prepend(). So the process is simple: create the element, modify it if needed, and then attach it to a parent element in the DOM.

3. What is Event Bubbling? And how does it work?
Answer:
Event Bubbling is a process where an event starts from the target element and then moves upward to its parent elements. For example, if we click a button inside a div, first the button’s event will run, then the div’s event will run, and then the body’s event will run. So the event travels from child to parent. This upward movement of the event is called Event Bubbling, and it happens automatically in JavaScript unless we stop it.

4. What is Event Delegation in JavaScript? Why is it useful?
Answer:Event Delegation is a technique where we add an event listener to a parent element instead of adding separate event listeners to multiple child elements. The parent listens for the event and checks which child triggered it using the event target. This is useful because it improves performance, reduces memory usage, and also works for dynamically added elements. Instead of adding many event listeners, we can manage everything with one listener on the parent.


5. What is the difference between preventDefault() and stopPropagation() methods?
Answer:preventDefault() is used to stop the default behavior of the browser. For example, it can stop a form from submitting or stop a link from opening. On the other hand, stopPropagation() is used to stop the event from moving upward to parent elements, which means it stops event bubbling. So the difference is that preventDefault() stops the browser’s default action, while stopPropagation() stops the event flow in the DOM.