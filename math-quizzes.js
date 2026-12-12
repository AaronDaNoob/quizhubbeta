function getMathQuizzes() {
  return [
    {
      id: "math-u1",
      subject: "Maths",
      unit: 1,
      name: "Unit 1 - Matrices",
      questions: [
        {"text":"1. If every minor of order 3 of matrix A is zero, then rank of A is","options":["3","0","less than 3","none of these"],"correct":2},
        {"text":"2. Rank of an identity matrix of order 4 is","options":["4","0","1","none of these"],"correct":0},
        {"text":"3. If the rank of a matrix A is 3 then the rank of transpose of A is","options":["less than 3","equal to 3","greater than 3","none"],"correct":1},
        {"text":"4. If A is 3x4 matrix the maximum possible value of the rank A is","options":["4","3","2","0"],"correct":1},
        {"text":"5. Let AX = B be a system of 3 linear equations in 3 unknowns and Ï(A) = Ï(A : B) = 3, then the system of equations is","options":["inconsistent with no solution","has two solutions","consistent and has infinite solutions","consistent and has a unique solution"],"correct":3},
        {"text":"6. If rank of a coefficient matrix and rank of the augmented matrix are equal then system is","options":["inconsistent","Consistent","equal","none"],"correct":1},
        {"text":"7. Rank of the matrix [[2,0,0,0],[0,2,0,0],[0,0,1,0],[0,0,10,10]] is","options":["1","2","4","3"],"correct":2},
        {"text":"8. If A = [4 3 2 1; 0 1 2 4; 0 0 (k/3 -6) 2] then the value of k for which AX = B is inconsistent is","options":["18","10","4","3"],"correct":0},
        {"text":"9. Find the rank of the matrix A = [[1,3,5],[4,6,7],[1,2,2]]","options":["3","2","1","0"],"correct":0},
        {"text":"10. Given A = [[2, -0.1],[0,3]] and A^{-1} = [[1/2, a],[0, b]] then find a + b","options":["6/20","7/20","8/20","5/20"],"correct":1},
        {"text":"11. The value of k for which the following equations have infinite solutions is","options":["2","3","-3","1"],"correct":2},
        {"text":"12. The system of equations x + 2y + z = 9, 2x + y + 3z = 7 can be expressed as","options":["[1 2 1; 2 1 3] = [9 7]^T[x y z]^T (format A)","[1 2 1; 2 1 3][9 7]^T  = [x y z]^T (format B)","[1 2 1; 2 1 3][x y z]^T = [9 7]^T (format C)","none"],"correct":2},
        {"text":"13. If 3x + 2y + z = 0, x + 4y + z = 0, 2x + y + 4z = 0, then the system of equations","options":["it is inconsistent","it has only the trivial solution x=0, y=0, z=0","it can be reduced to a single equation and so a solution does not exist","determinant of the matrix of coefficient is zero"],"correct":1},
        {"text":"14. If A is a square matrix such that A A' = I, then value of A' A is","options":["A^2","I","A^{-1}","0"],"correct":1},
        {"text":"15. If every minor of order r of a matrix A is zero, then rank of A is","options":["greater than r","equal to r","less than or equal to r","less than"],"correct":3},
        {"text":"16. The rank of matrix [[2, -1, 3, 1],[1, 4, -2, 1],[5, 2, 4, 2]] is","options":["1","2","3","4"],"correct":1},
        {"text":"17. If rank(A) = 2, rank(B) = 3 then rank(AB) is","options":["equal to 6","not equal to 6","0","one"],"correct":1},
        {"text":"18. If the rank of a matrix A is 3 then the rank of transpose of A is","options":["less than 3","equal to 3","greater than 3","equal to 0"],"correct":1},
        {"text":"19. If a matrix A is reduced to row echelon form then rank of the matrix is","options":["number of zero rows","number of non-zero rows","total number of rows","none"],"correct":1},
        {"text":"20. If A is 5 x 4 matrix the maximum possible value of the rank A is","options":["5","4","3","0"],"correct":1}
      ]
    }
  ];
}

function getMathUnit2() {
  return [
    {
      id: "math-u2",
      subject: "Maths",
      unit: 2,
      name: "Unit 2 - Eigenvalues & Eigenvectors",
      questions: [
        {"text":"1. The characteristic equation of the matrix A = [[4,1],[1,4]] is","options":["Î»^2 + 8Î» - 15 = 0","-Î»^2 - 8Î» + 15 = 0","Î»^2 - 8Î» + 15 = 0","-Î»^2 + 8Î» + 15 = 0"],"correct":2},
        {"text":"2. The eigenvalues of a real symmetric matrix are","options":["Always complex","Always imaginary","Always zero","Always real"],"correct":3},
        {"text":"3. If 5 is one of the eigenvalues of A, then 25 is an eigenvalue of which matrix?","options":["A + I","A^2","A^{-1}","2A"],"correct":1},
        {"text":"4. The sum and product of the eigenvalues of the matrix [[2,-3],[4,-2]] are","options":["0 and 8","-4 and -20","0 and -20","-4 and 8"],"correct":0},
        {"text":"5. The eigenvalues of the inverse of A = [[3,2],[2,3]] are","options":["1 and 5","3 and 3","1 and 1/5","2 and 4"],"correct":2},
        {"text":"6. If matrix A has eigenvalues 1, 3 and 5, then tr(A) =","options":["15","8","9","5"],"correct":2},
        {"text":"7. The power method estimates","options":["All eigenvalues","All eigenvectors","Determinant","Dominant eigenvalue"],"correct":3},
        {"text":"8. In each iteration of the Power Method, the next vector is obtained by","options":["Multiplying the matrix with the current vector","Multiplying the current vector by the inverse of the matrix","Taking the transpose of the matrix","Solving a linear system"],"correct":0},
        {"text":"9. Which matrix is likely to converge using the Power Method?","options":["[[2,0],[0,2]]","[[0,1],[1,0]]","[[-1,0],[0,1]]","[[5,2],[1,3]]"],"correct":3},
        {"text":"10. Consider A = [[2,1],[1,2]]. Then _____ is the dominant eigenvalue of A.","options":["1","2","3","0"],"correct":2},
        {"text":"11. Jacobi's method is used to find","options":["Solution of ODEs","Eigenvalues of symmetric matrices","Inverse of matrix","Determinant"],"correct":1},
        {"text":"12. In Jacobi's method, the matrix becomes","options":["Upper triangular","Tri-diagonal","Diagonal","Skew-symmetric"],"correct":2},
        {"text":"13. Given a symmetric matrix A = [[a11,a12],[a21,a22]], after the first Jacobi rotation, the goal is to","options":["Eliminate the entries a12 and a21","Eliminate the entry a11","Make the matrix singular","Find the determinant"],"correct":0},
        {"text":"14. In Jacobi's method the rotation angle Î¸ is typically determined from","options":["Based on the determinant","From the trace of the matrix","From the off-diagonal elements using tan(2Î¸)","From the matrix norm"],"correct":2},
        {"text":"15. The Givens rotation targets _____ elements at a time.","options":["One element","One row and one column","One off-diagonal element","All elements in a row"],"correct":2},
        {"text":"16. The purpose of applying the Givens rotation to a matrix is to","options":["Increase its trace","Reduce it to tridiagonal form","Make all elements zero","Make it symmetric"],"correct":1},
        {"text":"17. In Givens' method, the rotation angle Î¸ is typically determined using the formula","options":["tan(2Î¸) = 2a_{ij}/(a_{ii}-a_{jj})","tan(Î¸) = a_{12}/a_{13}","tan(2Î¸) = 2a_{ij}/(a_{ii}+a_{jj})","tan(Î¸) = a_{13}/a_{12}"],"correct":3},
        {"text":"18. For A= [[1,2,3],[2,1,2],[3,2,1]] when a Given's rotation is applied to eliminate A13 = 3 while maintaining symmetry, another element that becomes zero automatically is","options":["A31","A12","A23","A22"],"correct":0},
        {"text":"18. A diagonalized matrix has:","options":["Only zero eigenvalues","Zero determinant","Diagonal elements as eigenvalues","Only real eigenvectors"],"correct":2},
        {"text":"20. Diagonalization of a matrix can be applicable for:","options":["Solving ODEs","Computing powers of matrix","Matrix inversion","Rank calculation"],"correct":1}
      ]
    }
  ];
}

function getMathUnit3() {
  return [
    {
      id: "math-u3",
      subject: "Maths",
      unit: 3,
      name: "Unit 3 - Curvature & Radius of Curvature",
      questions: [
        {
    "text": "1. The derivative of arc S for the curve y = f(x) is dS/dx = ________",
    "options": ["1 + (dx/dy)Â²", "âˆš(1 + (dy/dx)Â²)", "âˆš(1 + dÂ²y/dxÂ²)", "1 + dx/dy"],
    "correct": 1
  },
  {
    "text": "2. The radius of curvature for the curve y = eË£ at the point where it crosses the y-axis is ________",
    "options": ["âˆš2", "2âˆš2", "âˆš2 / 2", "2"],
    "correct": 1
  },
  {
    "text": "3. The derivative of arc S for the curve x = f(t), y = g(t) is dS/dt = ________",
    "options": ["(dx/dt) + (dy/dt)", "âˆš((dx/dt)Â² + (dy/dt)Â²)", "(dx/dt)Â² + (dy/dt)Â²", "âˆš((dx/dt)Â² âˆ’ (dy/dt)Â²)"],
    "correct": 1
  },
  {
    "text": "4. The derivative of arc S for the curve r = f(Î¸) is dS/dÎ¸ = ________",
    "options": ["âˆš(rÂ² + (dr/dÎ¸)Â²)", "r + (dr/dÎ¸)Â²", "(r)Â² âˆ’ (dr/dÎ¸)Â²", "(r)Â² + (dr/dÎ¸)Â²"],
    "correct": 0
  },
  {
    "text": "5. The derivative of arc S for the curve r = f(Î¸) is dS/dÎ¸ = ________",
    "options": ["âˆš(1 + (r dÎ¸/dr)Â²)", "(r)Â² + (dr/dÎ¸)Â²", "âˆš(rÂ² + (dr/dÎ¸)Â²)", "r + (dr/dÎ¸)Â²"],
    "correct": 0
  },
  {
    "text": "6. The radius of curvature for the curve x = f(t), y = g(t) is Ï = ________",
    "options": [
      "{((xâ€²)Â² + (yâ€²)Â²)Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
      "{((xâ€²)Â² âˆ’ (yâ€²)Â²)Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
      "{((xâ€²) + (yâ€²))Â³/Â²} / (xâ€²yâ€³ âˆ’ xâ€³yâ€²)",
      "{((xâ€²)Â² + (yâ€²)Â²)Â³/Â²} / (2xâ€²yâ€³ âˆ’ xâ€³yâ€²)"
    ],

    "correct": 0
  },
  {
    "text": "7. If Ï† is the angle between the tangent and radius vector at any point on the curve r = f(Î¸) then tanÏ† = ________",
    "options": ["dr/ds", "dÎ¸/ds", "r dÎ¸/dr", "r dÎ¸/ds"],
    "correct": 2
  },
  {
    "text": "8. The radius of curvature for the curve r = f(Î¸) is Ï = ________",
    "options": [
      "{(rÂ² + (râ‚)Â²)Â³/Â²} / |rÂ² + 2(râ‚)Â² âˆ’ r râ‚‚|",
      "{(rÂ² + (râ‚)Â²)Â²/Â³} / |rÂ² + 2(râ‚)Â² âˆ’ r râ‚‚|",
      "{(rÂ² + (râ‚)Â³)Â³/Â²} / |rÂ² + 2(râ‚)Â² + r râ‚‚|",
      "{(rÂ² + (râ‚)Â²)Â³/Â²} / |rÂ² âˆ’ 2(râ‚)Â² âˆ’ r râ‚‚|"
    ],
    "correct": 0
  },
  {
    "text": "9. The derivative of arc S for the curve x = f(y) is dS/dy = ________",
    "options": ["âˆš(1 + (dx/dy)Â²)", "âˆš(1 + (dy/dx)Â²)", "âˆš(1 + dÂ²y/dxÂ²)", "âˆš(1 + dx/dy)"],
    "correct": 0
  },
  {
    "text": "10. Curvature of a straight line is ________",
    "options": ["3", "1", "2", "0"],
    "correct": 3
  },
  {
    "text": "11. The angle between the radius vector and the tangent for the curve r = 2 sin Î¸ is ________",
    "options": ["Ï€/4 + Î¸", "Ï€ âˆ’ Î¸", "Î¸", "Ï€/2 + Î¸"],
    "correct": 2
  },
  {
    "text": "12. The radius of curvature for the curve y = f(x) is Ï = ________",
    "options": ["(1 + yâ‚Â²)Â³/Â² / yâ‚‚", "(1 âˆ’ yâ‚Â²)Â³/Â² / yâ‚‚", "(1 + yâ‚‚Â²)Â³/Â² / yâ‚‚", "(1 + yâ‚Â²)Â² / yâ‚‚"],
    "correct": 0
  },
  {
    "text": "13. The radius of curvature for the curve x = eáµ—, y = eâ»áµ— at t = 0 is ________",
    "options": ["2", "âˆš3", "1", "âˆš2"],
    "correct": 3
  },
  {
    "text": "14. If f :|1 4| â†’ R is a differentiable function and f(2) = f(3) then ________â€‹",
    "options": [
      "fâ€²(c) â‰  0 for some c âˆˆ (2,3)",
      "fâ€²(c) = 0 for some c âˆˆ (1,4)",
      "fâ€²(c) = 0 for some c âˆˆ (1,2)",
      "fâ€²(c) = 0 for some c âˆˆ (3,4)"
    ],
    "correct": 1
  },
  {
    "text": "15. Two polar curves intersect orthogonally if ________",
    "options": ["tanÏ†â‚ Â· tanÏ†â‚‚ = 1", "tanÏ†â‚ Â· tanÏ†â‚‚ = Ï€/2", "tanÏ†â‚ + tanÏ†â‚‚ = 1", "tanÏ†â‚ Â· tanÏ†â‚‚ = âˆ’1"],
    "correct": 3
  },
  {
    "text": "16. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = log(x) in [1,e] is ________",
    "options": ["e âˆ’ 1", "1", "e + 1", "e"],
    "correct": 0
  },
  {
    "text": "17. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = xÂ² in [0,4] is ________",
    "options": ["3", "4", "2", "1"],
    "correct": 2
  },
  {
    "text": "18. The value of c got by applying Lagrangeâ€™s mean value theorem to the function f(x) = eË£ in [0,1] is ________â€‹",
    "options": ["e", "1", "log(e âˆ’ 1)", "e âˆ’ 1"],
    "correct": 2
  },
  {
    "text": "19. The polar form of the cartesian equation xÂ² + yÂ² = 9 is ________",
    "options": ["rÂ² = 81", "r = 3", "r sin Î¸ = 3", "r = 9"],
    "correct": 1
  },
  {
    "text": "20. The radius of curvature of the curve y = xÂ² when x = 0 is ________",
    "options": ["1/2", "5", "1/âˆš2", "2"],
    "correct": 0
  }
      ]
    }
  ];
}

function getMathUnit4() {
  return [
    {
      id: "math-u4",
      subject: "Maths",
      unit: 4,
      name: "Unit 4 - Partial Differentiation",
      questions: [
        {"text":"1. If u = y^x then âˆ‚u/âˆ‚y =","options":["y^x","y^x logy","y^x log(x)","xy^(x-1)"],"correct":3},
        {"text":"2. If f(x,y,z) = e^(xyz) then f_x(2,2,2) =","options":["4e^8","2e^8","8e^2","4"],"correct":0},
        {"text":"3. Given u = x + y, v = xy then âˆ‚(u,v)/âˆ‚(x,y)=","options":["x + y","0","x - y","1"],"correct":2},
        {"text":"4. If f(x,y) = x + y, where x = sint, y = cost then df/dt at t = Ï€/2 is","options":["âˆ’1","âˆ’2","âˆš2","0"],"correct":0},
        {"text":"5. If x = rcosÎ¸, y = rsinÎ¸ then the value of âˆ‚(x,y)/âˆ‚(r,Î¸) is","options":["r","1","0","-r"],"correct":0},
        {"text":"6. If r=fxx, s=fxy, t=fyy, then f(x,y) has minimum at (a,b) if,","options":["rt - sÂ² > 0 & r < 0 at (a,b)","rt - sÂ² < 0 & r > 0 at (a,b)","rt - sÂ² > 0 & r > 0 at (a,b)","rt - sÂ² < 0 & r > 0 at (a,b)"],"correct":2},
        {"text":"7. For the function f(x,y) = xÂ³yÂ²(1 - x - y)) one of the critical point is","options":["(1,1)","(3/5, 2/5)","(1/2, 1/3)","(1, 0)"],"correct":2},
        {"text":"8. If (0, 0) is the critical point of f(x,y) = xâ´ + yâ´ - xÂ² - yÂ² + 1 then which of the following is true?","options":["at (0,0) f is maximum","at (0,0) f is minimum","At (0,0) f is neither maximum nor minimum","Î”t (0,0) f_xx f_yy - (f_xy)Â² = 0"],"correct":0},
        {"text":"9. If u = xÂ³ + yÂ³, then âˆ‚Â²u/âˆ‚xâˆ‚y is","options":["3","0","3x + 3y","âˆ’3"],"correct":1},
        {"text":"10. If x(y^3) + xÂ²y = 2 is the equation of the curve, then the slope of the tangent at (1,1) is","options":["âˆ’3","âˆ’3/4","4","âˆ’4/4"],"correct":1},
        {"text":"11. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has maximum at (a,b) if,","options":["rt - sÂ² > 0 & r < 0 at (a,b)","rt - sÂ² < 0 & r < 0 at (a,b)","rt - sÂ² > 0 & r > 0 at (a,b)","rt - sÂ² < 0 & r > 0 at (a,b)"],"correct":0},
        {"text":"12. If u = x + y and v = x - y the value of Î»(u,v/x,y) is","options":["2","âˆ’2","âˆ’1","1"],"correct":1},
        {"text":"13. If u = y^x then âˆ‚u/âˆ‚x =","options":["y^x logy","1/y^x logy","xy^(xâˆ’1)","y^x"],"correct":0},
        {"text":"14. If f(x,y) = sin(x) + cos(y) + xyÂ², where x = cos(t), y = sin(t), then df/dt at t = Ï€/2 is","options":["2","âˆ’2","âˆ’1","0"],"correct":1},
        {"text":"15. If r = f_xx, s = f_xy, t = f_yy, then f(x,y) has neither maximum nor minimum at (a,b) if,","options":["rt - sÂ² > 0 & r < 0 at (a,b)","rt - sÂ² < 0 & r < 0 at (a,b)","rt - sÂ² > 0 & r > 0 at (a,b)","rt - sÂ² < 0 at (a,b)"],"correct":3},
        {"text":"16. If p = x + y + z, q = y + z, r = z then the value of âˆ‚(p,q,r)/âˆ‚(x,y,z) is","options":["âˆ’1","1","0","2"],"correct":1},
        {"text":"17. If u = 3xÂ²yz + 4xz - 7, then the value of u_xx at (1,1,0) is","options":["4","0","3","5"],"correct":1},
        {"text":"18. If u = xÂ² - yÂ², x = 2r - 3s + 4, y = âˆ’r + 8s - 5 then âˆ‚u/âˆ‚r =","options":["4x - 2y","0","x - y","4x + 2y"],"correct":3},
        {"text":"19. If u = 5(x^4)y - 7xyz + 9xy, then the value of f_xx at (1,0,1) is","options":["21","11","22","0"],"correct":2},
        {"text":"20. Given f_xx = 6x, f_xy = 0, f_yy = 6y then the stationary point (âˆ’1, 2) of f is","options":["A point of maximum","A point of minimum","a saddle point","Can't decide"],"correct":2}
      ]
    }
  ];
}

function getMathUnit5() {
  return [
    {
      id: "math-u5",
      subject: "Maths",
      unit: 5,
      name: "Unit 5 - Multiple Integrals",
      questions: [
        {"text":"1. The value of âˆ«â‚€Â¹ âˆ«â‚€Ë£ dy dx is","options":["1","2","0","1/2"],"correct":3},
        {"text":"2. The value of âˆ«â‚€Â¹ âˆ«â‚€^âˆšx dydx =","options":["2/3","3/2","1/3","3"],"correct":0},
        {"text":"3. The value of âˆ«â‚€^(Ï€/2) âˆ«â‚Â² r dr dÎ¸ =","options":["Ï€/4","Ï€/2","3Ï€/2","3Ï€/4"],"correct":3},
        {"text":"4. Which of the following formula can be used to find area of a plane region in the cartesian form?","options":["A = âˆ¬ x dx dy","A = âˆ¬ y dx dy","A = âˆ¬ f(x,y) dx dy","A = âˆ¬ dx dy"],"correct":3},
        {"text":"5. The value of âˆ«â‚‹â‚Â¹ âˆ«â‚€Â¹ âˆ«â‚‹â‚â° dx dy dz =","options":["2","0","-1","1"],"correct":0},
        {"text":"6. âˆ«â‚€Â¹ âˆ«â‚€^(x^2) dy dx represents","options":["The area bounded by the parabola y = xÂ², the line x = 1 and the x-axis","The area bounded by the parabolas y = xÂ² and yÂ² = x","The area bounded by the parabola y = xÂ², the line y = 1 and the y = axis","The area bounded by the parabola y = xÂ², the line y = 1 and the x = axis"],"correct":0},
        {"text":"7. âˆ«â‚€Â¹ âˆ«â‚€Ë£ eÊ¸ dy dx =","options":["e + 2","e","e - 2","2e"],"correct":2},
        {"text":"8. The value of âˆ«â‚€^c âˆ«â‚€^b âˆ«â‚€^a dz dy dx is","options":["ab","c","ab/2c","abc"],"correct":3},
        {"text":"9. Area of a region R in terms of polar co-ordinate is","options":["A = âˆ¬_R r dr dÎ¸","A = âˆ¬_R dr dÎ¸","A = âˆ¬_R rÂ² dr dÎ¸","A = âˆ¬_R (r + 1) dr dÎ¸"],"correct":0},
        {"text":"10. The value of âˆ«â‚€Â¹ âˆ«â‚€Â² xy dx dy is","options":["2","4","0","1"],"correct":3},
        {"text":"11. After changing the order of integration, the integral value of âˆ«â‚€^âˆž âˆ«â‚“^âˆž e^(-y)/y dy dx is same as","options":["âˆ«â‚€^âˆž âˆ«â‚€^y (e^(-y))/y dx.dy","âˆ«â‚€^âˆž âˆ«â‚€^âˆž e^(-y)/y dx.dy","âˆ«â‚€^x âˆ«â‚€^y e^(-y)/y dx.dy","âˆ«â‚€^1 âˆ«â‚“^âˆž e^(-y)/y dx.dy"],"correct":0},
        {"text":"12. In polar form, the integral âˆ«â‚€^âˆž âˆ«â‚€^âˆž e^(-(xÂ²+yÂ²)) dxdy is equal to","options":["âˆ«â‚€^(Ï€/2) âˆ«â‚€^âˆž e^(-rÂ²) r dr dÎ¸","âˆ«â‚€^(2Ï€) âˆ«â‚€^âˆž e^(-rÂ²) dr dÎ¸","âˆ«â‚€^(Ï€/2) âˆ«â‚€^âˆž e^(-(rÂ² + Î¸Â²)) dr dÎ¸","âˆ«â‚€^Ï€ âˆ«â‚€^âˆž e^(-r) r dr dÎ¸"],"correct":0},
        {"text":"13. The value of Î“(1/2) =","options":["âˆšÏ€/2","âˆšÏ€","âˆšÏ€/3","Ï€/2"],"correct":1},
        {"text":"14. Which of the following is true?","options":["Î“(n) = Î“(n+1)","Î“(n+1) = nÎ“(n)","Î“(n+1) = n + 2Î“(n)","Î“(n+2) = nÎ“(n)"],"correct":1},
        {"text":"15. The value of âˆ«â‚€^(Ï€/2) sinÂ³x cos^4 x dx is","options":["3Ï€/280","2/35","Ï€âˆšÏ€/35","35/27"],"correct":1},
        {"text":"16. The value of Î²(3, 2) is:","options":["1/12","1/2","1/10","1/24"],"correct":0},
        {"text":"17. For any m > 0, Î²(m, 1) =","options":["1","m","0","1/m"],"correct":3},
        {"text":"18. If m, n > 0 then Î²(m,n+1)/Î²(m+1,n) equals","options":["m/n","n/m","1","0"],"correct":1},
        {"text":"19. The value Î²(1/2, 1/2) is","options":["1","-1","Ï€","âˆšÏ€"],"correct":2},
        {"text":"20. The value of âˆ«â‚€^âˆž e^(-xÂ²) dx is","options":["âˆšÏ€","(âˆšÏ€)/2","âˆšÏ€/2","Ï€/2"],"correct":1}
      ]
    }
  ];
}