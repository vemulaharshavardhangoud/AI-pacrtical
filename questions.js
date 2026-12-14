const questions = [
[
["A vacuum remembers the rooms it has cleaned. Which feature does this demonstrate?",["An internal state","A utility score","A perfect sensor"],0,"A model-based agent maintains information beyond its current percept."],
["For a taxi agent, which PEAS item is an actuator?",["Camera","Brake","Safety score"],1,"The brake performs an action. Cameras sense, while safety measures performance."],
["A driver cannot see behind a parked bus. Which property follows?",["Static environment","Fully observable environment","Partially observable environment"],2,"Relevant information about the environment is hidden from the agent."]
],[
["Two roads have different costs. Which search expands the lowest cost paid so far?",["DFS","Uniform-cost search","Greedy best-first"],1,"UCS prioritises g(n), the accumulated path cost."],
["A node costs 7 to reach and its heuristic is 4. What is its A* priority?",["3","4","11"],2,"A* uses f(n) = g(n) + h(n), so 7 + 4 = 11."],
["MAX chooses between MIN nodes with leaves (4,7) and (3,9). What is the minimax value?",["4","7","9"],0,"MIN returns 4 and 3. MAX selects the larger guaranteed score, 4."]
],[
["A system starts from the query Eligible(Asha) and looks for prerequisites. Which method is this?",["Forward chaining","Backward chaining","Clustering"],1,"Backward chaining works from the goal towards supporting facts."],
["Resolve P with the clause ¬P ∨ Q. What remains?",["¬Q","P ∧ Q","Q"],2,"The complementary literals P and ¬P are eliminated."],
["Which part of an expert system holds observations for the current case?",["Working memory","Domain ontology","Explanation facility"],0,"Working memory stores case-specific facts and intermediate conclusions."]
],[
["One class has one legal time slot and another has three. Which heuristic selects the first class?",["LCV","MRV","Hill climbing"],1,"Minimum remaining values selects the variable with the smallest legal domain."],
["If X < Y and Y can only be 2, which X value has support?",["3","2","1"],2,"Only 1 is less than the available value of Y."],
["In STRIPS, which list holds facts made false by an action?",["Delete list","Add list","Preconditions"],0,"The delete list removes facts from the current state."]
],[
["Of 20 messages containing a keyword, 15 are spam. What is P(spam given keyword)?",["15%","75%","25%"],1,"Only messages containing the evidence enter the denominator: 15/20 = 0.75."],
["In an umbrella HMM, what kind of probability is P(umbrella today given rain today)?",["Transition","Prior","Emission"],2,"An emission connects the hidden state to the observed evidence at the same time."],
["A certain action gives 2 now and leads to a state valued at 10. With discount 0.5, what is its action value?",["7","12","5"],0,"Immediate reward plus discounted next-state value is 2 + 0.5 × 10 = 7."]
],[
["With k = 3, the nearest labels are A, B and A. What does standard k-NN classify the query as?",["B","A","A and B equally"],1,"Two of the three neighbours vote for A."],
["During neural network training, which step computes gradients?",["Backpropagation","Deployment","Forward prediction alone"],0,"Backpropagation uses the chain rule to compute loss gradients."],
["The same trip inputs now yield shorter travel times after a highway opens. What changed?",["Number of classes","Sensor type","Input-to-target relationship"],2,"A change in the input-to-target relationship is concept drift."]
]];
