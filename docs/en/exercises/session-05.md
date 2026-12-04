# Session 5 exercise: Reed–Solomon distance

[Session 5: Error-correcting codes and information theory](../learn/session-05) · [Exercises index](./)

Compute RS codewords and use distance to derive correction ability.

## Exercise 1: Encode by evaluation

Evaluate $f(X)=2X+1$ and $g(X)=1$ at $0,1,2,3,4$ over $\mathbb F_7$ and find the Hamming distance.

::: details Sample answer
The words are $(1,3,5,0,2)$ and $(1,1,1,1,1)$; only position $0$ matches, so the distance is $4$.
:::

## Exercise 2: Derive the minimum distance

Why must two distinct polynomials of degree $<2$ differ at four or more of the five evaluation points? Use Exercise 1 to determine the minimum distance.

::: details Sample answer
Their difference is a nonzero polynomial of degree at most one, hence has at most one root. The lower bound of $4$ is attained in Exercise 1.
:::

## Exercise 3: Correct one error

For received word $(1,3,6,0,2)$, identify the candidate from Exercise 1 within distance one and locate the error. Explain why no other codeword can lie within the same radius.

::: details Sample answer
The word for $f$ is within distance one; correct the value at evaluation point $2$ from $6$ to $5$. Two words within that radius would be at distance at most two, contradicting minimum distance four.
:::

