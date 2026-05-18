# Experiment - External-Cavity Diode Lasers (PID Loops / Electronics)

## Apparatus

Our apparatus for this experiment consists of a few main components.

1. Laser block







## Procedure

We will be assembling

### Ziegler-Nichols tuning

The most important part of configuring the PID controller is setting the constants   $$K_p, K_i, K_d$$. We will be following the Ziegler-Nichols method for tuning.

1. Turn off the Integral and Derivative components for the controller; only use Proportional control
2. Slowly increase the gain (i.e., $$K_p$$) until the process starts to oscillate. Measure the final gain value is known as $$K_u$$; and the period of oscillation as $$T_u$$.
3. We can set the PID variables using the following table

| Controller | K\_p       | K\_i        | K\_d     |
| ---------- | ---------- | ----------- | -------- |
| P          | K\_u / 2   |             |          |
| PI         | K\_u / 2.5 | T\_u / 1.25 |          |
| PID        | 0.6 K\_u   | T\_U / 2    | T\_u / 8 |

## References

Piezo Driver - [Link](https://www.piezodrive.com/product/pdu150-three-channel-ultra-low-noise-150v-piezo-driver/)

TEC and laser driver - [Link](https://modularonetech.com/products/combined-tec-and-ld-driver-boards/)

[https://www.crystalinstruments.com/blog/2020/8/23/pid-control-theory](https://www.crystalinstruments.com/blog/2020/8/23/pid-control-theory)
