window.DSD_SOURCE = {
  "id": "dsd-verilog-mcq",
  "name": "Digital System Design - Verilog MCQ Question Bank",
  "title": "Digital System Design - Verilog MCQ Question Bank",
  "subject": "Digital System Design",
  "category": "Digital System Design",
  "unit": null,
  "cycle": "dsd",
  "description": "Digital System Design and Verilog MCQ question bank transcribed from the supplied PDF. Question wording, options, and marked answers are preserved from the source PDF.",
  "difficulty": "medium",
  "tags": [
    "digital-system-design",
    "verilog",
    "mcq"
  ],
  "version": "1.0.0",
  "questionsCount": 80,
  "questions": [
    {
      "id": "dsd-verilog-q1",
      "text": "1. Which of the following operators has the highest precedence in Verilog?",
      "options": [
        "Unary",
        "Multiplication",
        "Addition",
        "Conditional"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q2",
      "text": "2. The default data type in Verilog",
      "options": [
        "reg",
        "logic",
        "wire",
        "integer"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q3",
      "text": "3. What modeling style is demonstrated by the given 4-to-1 multiplexer code using an assign statement and conditional operators?",
      "options": [
        "Structural",
        "Behavioral",
        "Gate-level",
        "Dataflow"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q4",
      "text": "4. What is the value of F if X = 4'b1010 and assign F = ^X?",
      "options": [
        "0000",
        "0",
        "111111",
        "1"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q5",
      "text": "5. How is a Verilog testbench used?",
      "options": [
        "To synthesize hardware designs",
        "To simulate and verify hardware designs",
        "To debug software programs",
        "To measure clock frequency"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q6",
      "text": "6. What is the default value of the reg data type?",
      "options": [
        "0",
        "1",
        "X",
        "Z"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q7",
      "text": "7. What is the purpose of the parameter keyword in Verilog?",
      "options": [
        "To specify the clock frequency",
        "To define constants",
        "To declare the input/output ports of a module",
        "To specify the number of simulation cycles"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q8",
      "text": "8. Which statement would you use in Verilog to instantiate a 2-to-4 decoder within another module?",
      "options": [
        "decoder my_decoder (.in(in), .out(out));",
        "assign out = decode(in);",
        "always @(in) begin out = decode(in); end",
        "primitive my_decoder(in, out);"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q9",
      "text": "9. Which statement accurately describes a 2-to-1 multiplexer using a User Defined Primitive (UDP)?",
      "options": [
        "The UDP uses multiple always blocks.",
        "The UDP defines the output from its data inputs and select input.",
        "The UDP defines the multiplexer behavior using logic gates.",
        "The UDP cannot be used for defining multiplexers."
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q10",
      "text": "10. Which Verilog statement defines the dataflow style for a 4-bit adder?",
      "options": [
        "assign sum = A + B;",
        "always @(posedge clk) sum <= A + B;",
        "always @(posedge clk) sum = A + B;",
        "initial begin sum = A + B; end"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q11",
      "text": "11. Which of the following circuits is not combinational?",
      "options": [
        "Multiplexer",
        "Decoder",
        "Flip Flop",
        "Adder"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q12",
      "text": "12. Which Verilog code snippet demonstrates the correct use of a UDP for a 1-bit full adder?",
      "options": [
        "UDP declaration with two outputs (sum and carry) and a table",
        "UDP declaration with two outputs (sum and carry) and an incomplete table",
        "UDP declaration with two outputs and an incomplete set of rows",
        "Separate primitives for Sum and Carry (since a UDP can have only one output)"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q13",
      "text": "13. Which statement would you use in Verilog to instantiate a 2-to-4 decoder within another module?",
      "options": [
        "decoder my_decoder (.in(in), .out(out));",
        "assign out = decode(in);",
        "always @(in) begin out = decode(in); end",
        "primitive my_decoder(in, out);"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q14",
      "text": "14. How many select lines are required to implement an 8-to-1 multiplexer?",
      "options": [
        "2",
        "4",
        "3",
        "8"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q15",
      "text": "15. @posedge means",
      "options": [
        "Transition from x to 1",
        "Transition from 0 to 1, x or z",
        "Transition from z to 1, x",
        "Transition from 1 to 0"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q16",
      "text": "16. What are the total number of paths possible to Sensitize?",
      "options": [
        "5",
        "4",
        "3",
        "6"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q17",
      "text": "17. Which Verilog code snippet demonstrates the correct use of a UDP for a 1-bit full adder?",
      "options": [
        "UDP declaration with malformed syntax/table",
        "UDP declaration with two outputs and a truth table",
        "UDP declaration with two outputs and a truth table",
        "Separate primitives for Sum and Carry (since a UDP can have only one output)"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q18",
      "text": "18. Which one of the following represents a hardware component in Verilog?",
      "options": [
        "Module",
        "Function",
        "Loop",
        "Variable"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q19",
      "text": "19. How many 2-to-1 multiplexers are needed to implement a 4-to-1 multiplexer?",
      "options": [
        "1",
        "2",
        "3",
        "4"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q20",
      "text": "20. In Verilog, what is the purpose of the always block?",
      "options": [
        "To declare variables",
        "To instantiate modules",
        "To specify simulation time",
        "To describe behavior using procedural statements"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q21",
      "text": "21. Which is a valid Verilog code snippet for a 2-to-4 decoder using behavioral modeling?",
      "options": [
        "always @(*) with a case statement assigning the four output bits",
        "A continuous assign expression",
        "Gate-level and primitives",
        "Behavioral modeling cannot be used for a decoder"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q22",
      "text": "22. Which statement is true about structural modeling in Verilog?",
      "options": [
        "It uses always blocks to describe behavior",
        "It uses assign statements to describe behavior",
        "It connects predefined modules using instantiation",
        "It is used for defining continuous assignments"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q23",
      "text": "23. Which of the following circuits is not combinational?",
      "options": [
        "Multiplexer",
        "Decoder",
        "Flip-Flop",
        "Adder"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q24",
      "text": "24. In the following Verilog code, what will the output Q be when clk is high and D is 1?\\nalways@(posedge clk) begin\\nQ <= D;\\nend",
      "options": [
        "0",
        "1",
        "x",
        "last value of Q"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q25",
      "text": "25. What is the role of the assign statement in dataflow modeling?",
      "options": [
        "It is used to define sequential logic",
        "It is used to create continuous assignments in combinational logic",
        "It is primarily used in structural modeling to connect components",
        "It is used to create delay elements in the design"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q26",
      "text": "26. What is the value of y for the given Verilog code?",
      "options": [
        "5'b00010",
        "5'b01110",
        "5'b01010",
        "5'b01011"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q27",
      "text": "27. What is the output for A = 4'b1001 and B = 4'b1110 in the given comparator module?",
      "options": [
        "greater=1, equal=0, less=0",
        "greater=0, equal=0, less=1",
        "greater=0, equal=1, less=0",
        "greater=0, equal=0, less=0"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q28",
      "text": "28. Which one of the following represents a hardware component in Verilog?",
      "options": [
        "Module",
        "function",
        "Loop",
        "variable"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q29",
      "text": "29. In Verilog, what is the purpose of the always block?",
      "options": [
        "To declare variables",
        "To instantiate modules",
        "To specify simulation time",
        "To describe behavior using procedural statements"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q30",
      "text": "30. @negedge means",
      "options": [
        "Transition from x to 1",
        "Transition from 0 to 1, x or z",
        "Transition from z to 1, x",
        "Transition from 1 to 0"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q31",
      "text": "31. Which test set can be used to detect all faults in the below network?",
      "options": [
        "00, 01, 10",
        "01, 10, 11",
        "00, 11, 10",
        "11, 10"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q32",
      "text": "32. To sensitize a path through an input of which gate must all other inputs be set to 1?",
      "options": [
        "AND",
        "NOR",
        "OR",
        "EXOR"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q33",
      "text": "33. How does a latch differ from a flip-flop in Verilog?",
      "options": [
        "A latch is edge-triggered, while a flip-flop is level-triggered",
        "A flip-flop is edge-triggered, while a latch is level-triggered",
        "A latch and a flip-flop are functionally identical",
        "A latch is asynchronous, while a flip-flop is synchronous"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q34",
      "text": "34. A group of bits 11001 is serially shifted (right-most bit first) into a 5-bit parallel output shift register initially containing 01110. What does it contain after three clock pulses?",
      "options": [
        "01110",
        "00001",
        "00101",
        "00110"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q35",
      "text": "35. What does the following Verilog code describe: reg [3:0] count; always @(posedge clk) count <= count + 1;?",
      "options": [
        "A 4-bit synchronous counter",
        "A 4-bit asynchronous counter",
        "A 4-bit shift register",
        "A 4-bit latch"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q36",
      "text": "36. What happens when the reset signal of an asynchronous counter is deasserted?",
      "options": [
        "It immediately starts counting from the highest value",
        "It stops counting until reset is asserted again",
        "It toggles randomly",
        "The counter resumes its normal operation"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q37",
      "text": "37. What is the purpose of posedge in an always @(posedge clk) block?",
      "options": [
        "It represents the rising edge of a clock signal",
        "It defines an input port",
        "It declares a new variable",
        "It represents the falling edge of a clock signal"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q38",
      "text": "38. What is the typical usage of the reg keyword in a RAM module?",
      "options": [
        "To declare input ports",
        "To define output ports",
        "To define storage elements for data",
        "To specify the clock signal"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q39",
      "text": "39. Which of the following describes a ROM read operation in Verilog?",
      "options": [
        "assign data_out = rom[address];",
        "always @(address) data_out = rom[address];",
        "assign rom[address] = data_in;",
        "always @(posedge clk) data_out = rom[address];"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q40",
      "text": "40. What is the time period of the clock in 'always #20 clock = ~clock'?",
      "options": [
        "10",
        "20",
        "40",
        "50"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q41",
      "text": "41. How many flip-flops will be synthesized by the given three-stage clocked code?",
      "options": [
        "2",
        "3",
        "1",
        "none"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q42",
      "text": "42. Which Verilog statement shifts a 4-bit shift register left by one position?",
      "options": [
        "data <= {data[2:0], serial_in};",
        "data <= {serial_in, data[3:1]};",
        "data <= data << 1;",
        "data <= {data[3], data[2:0]};"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q43",
      "text": "43. How do you model a 3-bit synchronous up-counter in Verilog?",
      "options": [
        "reg [2:0] count; always @(posedge clk) count <= count - 1;",
        "reg [2:0] count; always @(posedge clk) count <= count + 1;",
        "reg [2:0] count; always @* count <= count + 1;",
        "reg [2:0] count; always @* count <= count - 1;"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q44",
      "text": "44. What does synchronous reset mean in a synchronous counter?",
      "options": [
        "The reset occurs independently of the clock signal",
        "The reset signal triggers all flip-flops asynchronously",
        "The reset signal is delayed by the clock signal",
        "The reset is applied at the next clock edge"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q45",
      "text": "45. Which of the following describes a ROM read operation in Verilog?",
      "options": [
        "assign data_out = rom[address];",
        "always @(address) data_out = rom[address];",
        "assign rom[address] = data_in;",
        "always @(posedge clk) data_out = rom[address];"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q46",
      "text": "46. What does the Verilog code reg [3:0] count; always @(posedge clk) count <= count + 1; describe?",
      "options": [
        "A 4-bit asynchronous counter",
        "A 4-bit shift register",
        "A 4-bit latch",
        "A 4-bit synchronous counter"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q47",
      "text": "47. What does the Verilog <= operator do in a flip-flop model?",
      "options": [
        "Performs an immediate assignment",
        "Performs a non-blocking assignment",
        "Performs a blocking assignment",
        "Initializes a variable"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q48",
      "text": "48. What does shift_reg <= {shift_reg[6:0], serial_in}; do?",
      "options": [
        "Shifts the register to the right",
        "Shifts the register to the left",
        "Keeps the register unchanged",
        "Performs a parallel load"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q49",
      "text": "49. Which operator is used to trigger an event?",
      "options": [
        "->",
        "=>",
        "@",
        "==="
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q50",
      "text": "50. @posedge means",
      "options": [
        "Transition from x to 1",
        "Transition from 0 to 1",
        "Transition from z to 1,x",
        "Transition from 1 to 0"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q51",
      "text": "51. What is the typical counting range of a 4-bit asynchronous counter?",
      "options": [
        "0 to 15",
        "2 to 15",
        "1 to 15",
        "0 to 7"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q52",
      "text": "52. Which Verilog statement shifts a 4-bit shift register left by one position?",
      "options": [
        "data <= {data[3:1], data[0]};",
        "data <= {serial_in, data[3:1]};",
        "data <= data << 1;",
        "data <= {data[3], data[2:0]};"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q53",
      "text": "53. How do you model a 3-bit synchronous up-counter in Verilog?",
      "options": [
        "reg [2:0] count; always @(posedge clk) count <= count - 1;",
        "reg [2:0] count; always @(posedge clk) count <= count + 1;",
        "reg [2:0] count; always @* count <= count + 1;",
        "reg [2:0] count; always @* count <= count - 1;"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q54",
      "text": "54. How does a latch differ from a flip-flop in Verilog?",
      "options": [
        "A latch is edge-triggered, while a flip-flop is level-triggered",
        "A flip-flop is edge-triggered, while a latch is level-triggered",
        "Both are same",
        "Type of modeling style is different"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q55",
      "text": "55. How are flip-flops connected in an asynchronous counter?",
      "options": [
        "All flip-flops receive the same clock signal",
        "Each flip-flop's output is connected to the clock of the next flip-flop",
        "Flip-flops are connected in parallel",
        "Flip-flops are connected in series with a common clock"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q56",
      "text": "56. In a moore machine, what does the output depend upon?",
      "options": [
        "current state only",
        "Input Only",
        "Previous state & current state",
        "current state and input"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q57",
      "text": "57. What is the purpose of shift_reg <= {shift_reg[6:0], serial_in};?",
      "options": [
        "To perform a right shift operation",
        "To perform a left shift operation",
        "To load parallel data",
        "To reset the register"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q58",
      "text": "58. Which of the following describes a ROM read operation in Verilog?",
      "options": [
        "assign data_out = rom[address];",
        "always @(address) data_out = rom[address];",
        "assign rom[address] = data_in;",
        "always @(posedge clk) data_out = rom[address];"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q59",
      "text": "59. FSM stands for",
      "options": [
        "Final State Machine",
        "Finite State Machine",
        "Finite Set Machine",
        "Final Set Machine"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q60",
      "text": "60. Given the state table S0: (0→S1, 1→S2), S1: (0→S2, 1→S0), S2: (0→S2, 1→S1), starting at S0, what is the final state for input 0011?",
      "options": [
        "The FSM ends in state S0",
        "The FSM ends in state S2",
        "The FSM ends in state S1",
        "The FSM is in a non-accepting state"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q61",
      "text": "61. Verilog testbench is used",
      "options": [
        "To synthesize hardware designs",
        "To debug software programs",
        "To simulate and verify hardware designs",
        "To measure clock frequency"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q62",
      "text": "62. Which type of counter does not change its state on every clock pulse?",
      "options": [
        "Synchronous counter",
        "Up Counter",
        "Asynchronous counter",
        "Down Counter"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q63",
      "text": "63. What does reg [15:0] ram [7:0]; define in Verilog?",
      "options": [
        "An 8-bit wide, 16-location RAM",
        "A 16-bit wide, 2^16-location RAM",
        "A 16-bit wide, 8-location RAM",
        "An 8-bit wide, 2^16-location RAM"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q64",
      "text": "64. What type of reset is used in the given always @(posedge clk or negedge reset) code with if (!reset)?",
      "options": [
        "Asynchronous active-high reset",
        "Synchronous active-low reset",
        "Synchronous active-high reset",
        "Asynchronous active-low reset"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q65",
      "text": "65. What is the typical usage of the reg keyword in a RAM module?",
      "options": [
        "To declare input ports",
        "To define output ports",
        "To define storage elements for data",
        "To specify the clock signal"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q66",
      "text": "66. What is the primary use of a starting state in a Finite State Machine?",
      "options": [
        "To identify the final state of the machine",
        "To determine the machine's output",
        "To define the state where processing begins",
        "To represent the machine's memory"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q67",
      "text": "67. In a Finite State Machine, what is the role of a transition function?",
      "options": [
        "To determine the initial state",
        "To determine the final state",
        "To map a state and an input symbol to a next state",
        "To provide an output based on the current state"
      ],
      "correct": 2,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q68",
      "text": "68. In a moore machine, what does the output depend upon?",
      "options": [
        "current state only",
        "Input Only",
        "Previous state & current state",
        "current state and input"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q69",
      "text": "69. What is the value of F if x = 4'b10101 and assign F = ^x?",
      "options": [
        "00000",
        "1",
        "11111",
        "0"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q70",
      "text": "70. Which is NOT typically part of an FPGA architecture?",
      "options": [
        "Configurable Logic Blocks (CLBs)",
        "Static RAM (SRAM) cells",
        "Digital Signal Processing (DSP) slices",
        "Central Processing Unit (CPU)"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q71",
      "text": "71. Which component in an FPGA is responsible for implementing logic functions?",
      "options": [
        "Look-Up Tables (LUTs)",
        "Memory blocks",
        "Digital Signal Processors (DSPs)",
        "I/O blocks"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q72",
      "text": "72. Statement 1: Mealy machines react faster to inputs. Statement 2: Moore machine has more circuit delays. Choose the correct option:",
      "options": [
        "Statement 1 is true, and Statement 2 is false",
        "Statement 1 is true, and Statement 2 is true",
        "Statement 1 is false, and Statement 2 is true",
        "Statement 1 is false, and Statement 2 is false"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q73",
      "text": "73. In a Moore machine, the output depends upon?",
      "options": [
        "Current state only",
        "Input only",
        "Previous state and current state",
        "Current state and input"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q74",
      "text": "74. An FSM is described by the state diagram shown in Figure below. If the system is in State Srst and the input sequence applied is 1101, what is the sequence of system output?",
      "options": [
        "0011",
        "1100",
        "1101",
        "1111"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q75",
      "text": "75. Given the state table S0: (0→S1, 1→S2), S1: (0→S2, 1→S0), S2: (0→S2, 1→S1), starting at S0, where does the FSM end for input 010?",
      "options": [
        "S0",
        "S1",
        "S2",
        "The FSM does not reach any final state"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q76",
      "text": "76. What is a key advantage of FPGAs over traditional ASICs?",
      "options": [
        "FPGAs are more cost-effective for high-volume production",
        "FPGAs are typically faster than ASICs in all applications",
        "FPGAs require no additional design tools",
        "FPGAs can be reprogrammed to accommodate changes or errors"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q77",
      "text": "77. Ripple counters are also called",
      "options": [
        "SSI counters",
        "Asynchronous counters",
        "Synchronous counters",
        "VLSI counters"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q78",
      "text": "78. Moore machine has ______ states than a Mealy machine.",
      "options": [
        "Fewer",
        "More",
        "Equal",
        "Negligible"
      ],
      "correct": 1,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q79",
      "text": "79. For the FSM table S0: (0→S1, 1→S2), S1: (0→S2, 1→S0), S2: (0→S2, 1→S1), starting at S0, what is the shortest input string that reaches S2?",
      "options": [
        "1",
        "0",
        "01",
        "00"
      ],
      "correct": 0,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    },
    {
      "id": "dsd-verilog-q80",
      "text": "80. In a Finite State Machine, what is the role of a transition function?",
      "options": [
        "To determine the initial state",
        "To determine the final state",
        "To provide an output based on the current state",
        "To map a state and an input symbol to a next state"
      ],
      "correct": 3,
      "difficulty": "medium",
      "category": "Digital System Design - Verilog",
      "tags": [
        "dsd",
        "verilog",
        "mcq"
      ]
    }
  ],
  "source": {
    "file": "DSD_with_Verilog_MCQ_QB.pdf",
    "pages": 10,
    "questionNumbering": "Original PDF numbering 1-80 preserved",
    "answerKeyPolicy": "Answers reproduce the options marked in red in the source PDF, including any source errors. No independent corrections have been applied."
  }
};

function getDSDQuizzes() {
  const source = window.DSD_SOURCE;
  const allQs = source.questions || [];
  
  const unitChunks = [
    { unit: 1, name: "Unit 1 - Verilog Basics & Operators", questions: allQs.slice(0, 20) },
    { unit: 2, name: "Unit 2 - Combinational & Sequential Logic", questions: allQs.slice(20, 40) },
    { unit: 3, name: "Unit 3 - FSM & Behavioral Modeling", questions: allQs.slice(40, 60) },
    { unit: 4, name: "Unit 4 - Advanced Verilog & Synthesis", questions: allQs.slice(60, 80) }
  ];

  const quizzes = unitChunks.map(chunk => ({
    id: "dsd-u" + chunk.unit,
    subject: "DSD",
    unit: chunk.unit,
    name: chunk.name,
    title: chunk.name,
    category: "Digital System Design",
    cycle: "dsd",
    difficulty: "medium",
    note: "Digital System Design Verilog MCQ question bank.",
    tags: ["dsd", "digital-system-design", "verilog", "unit-" + chunk.unit],
    questions: chunk.questions.map(q => ({
      text: q.text,
      image: q.image || null,
      options: q.options,
      correct: q.correct,
      explanation: q.explanation || null
    }))
  }));

  quizzes.push({
    id: "dsd-combined",
    subject: "DSD",
    unit: [1, 2, 3, 4],
    name: "DSD - All Units Combined",
    title: "Digital System Design - All Units",
    category: "Digital System Design",
    cycle: "dsd",
    difficulty: "medium",
    note: "Digital System Design Verilog MCQ question bank.",
    tags: ["dsd", "digital-system-design", "verilog", "combined"],
    questions: quizzes.flatMap(q => q.questions)
  });

  return quizzes;
}
