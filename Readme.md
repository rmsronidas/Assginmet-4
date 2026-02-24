1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

answer : The getElementById() method allows you to find a single element from the page based on its unique id. Because the id of an element can only ever exist once in the document, it will only ever return a single item from your request. The getElementsByClassName() method will find the desired elements associated to a particular class name and return an HTML collection of those elements (the HTML collection is not a real array, but rather a collection). The querySelector() method allows you to find the first element that matches any CSS selector (whether it’s an id, class, tag, or valid CSS selector). The querySelectorAll() method will return every single element that matches the provided CSS selector in a NodeList (which has built-in methods such as forEach()). The most distinct difference between these methods is the number of elements returned and type of selector used in order to match the elements that are returned.


Example:const tabs = document.querySelectorAll(".tab");
        const jobcontainer = document.getElementById("jobcontainer");





2. How do you create and insert a new element into the DOM?

Answer : The steps for creating a new DOM element generally fall into three categories: (1) create an element using the JavaScript HTML DOM function 'document.createElement()', (2) modify the new element's properties (i.e., text content, CSS classes, and/or other attributes), and (3) insert the new element into an existing element using DOM methods (i.e., appendChild, append, etc.). Therefore, the typical sequence of steps would be as follows: create, modify, and append.

For example: const newCard = document.createElement("div");
    newCard.classList.add("job-card");
    jobcontainer.appendChild(newCard);

3. What is Event Bubbling? And how does it work?

Answer: When an event occurs on a DOM element, this is called Event Bubbling. Essentially, this means when you click on an element within the DOM tree, first the child event is executed, followed by all of its parent events in the order of their position in the DOM tree .

example: jobcontainer.addEventListener("click",(e)=>{

    When we click Interview, Rejected, or Delete button inside a job card, the event first happens on that button and then bubbles up to jobcontainer. That is why the parent container can detect which button was clicked using e.target.

4. What is Event Delegation in JavaScript? Why is it useful?

Answer: In Event Delegation, we create just one event listener for a parent rather than having many separate event listeners on many children. The parent node will listen for all events and be able to identify which child generated the corresponding event by referring to the event.target. This method is advantageous in terms of improved performance, reduced use of memory, and accommodating for elements added dynamically using JavaScript after the page is loaded.

example :jobcontainer.addEventListener("click",(e)=>{

    Instead of adding click event to every .inter_btn, .rej_btn, and .icon-delete, you added one event listener to jobcontainer and checked:

    if (e.target.classList.contains("inter_btn"))
    if (e.target.classList.contains("rej_btn"))
    if (e.target.closest(".icon-delete"))


5. What is the difference between preventDefault() and stopPropagation() methods?

Answer: The preventDefault() function stops the default action of the browser, like stopping a form from submitting or stopping a link from opening. 

The stopPropagation() function stops an event from bubbling to its parent elements, thus stopping the event from propagating.

 So, the difference is that preventDefault() controls browser action, and stopPropagation() controls the flow of an event in the DOM.