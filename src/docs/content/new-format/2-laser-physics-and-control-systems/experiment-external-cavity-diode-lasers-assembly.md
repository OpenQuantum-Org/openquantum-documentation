# Experiment - External-Cavity Diode Lasers (Assembly)

## Overview

Assembling the external-cavity diode laser is the most mechanically tricky aspect of the entire experiment and will require some patience. The most critical aspect of the external cavity laser is achieving **feedback mode**, such that the light reflected off the grating is coupled back into the diode gain chip. This enables the narrowing of the linewidth and the tunability of the laser. The procedure for this is discussed in detail below.

## Bill of Materials

{% embed url="https://a360.co/4ffQh3q" %}

**Optomechanics**

* [Thorlabs LDM21](https://www.thorlabs.com/thorproduct.cfm?partnumber=LDM21) Laser Diode Mount
* [Sharp GH0782RA2C 200mW 780nm Diode](https://www.laserse.com/p/5pcs-sharp-gh0782ra2c-infrared-ir-%CF%865-6mm-780nm-785nm-200mw-laser-diode-ld-for-modules/)
* [Thorlabs C230TMB-D Aspheric Collimating Lens](https://www.thorlabs.com/thorproduct.cfm?partnumber=C230TMD-B)
* [Thorlabs S1TM09 SM1 to M9 Adapter](https://www.thorlabs.com/thorproduct.cfm?partnumber=S1TM09)
* [Thorlabs CPMA3 Snap-On Cage Bracket](https://www.thorlabs.com/thorproduct.cfm?partnumber=CPMA3)
* [Thorlabs KM05S](https://www.thorlabs.com/thorproduct.cfm?partnumber=KM05S#ad-image-0) Grating Mount
* [Thorlabs GH13-18V Holographic Grating](https://www.thorlabs.com/thorproduct.cfm?partnumber=GH13-18V)
* [10mm Length, 4.5mm I.D. 7.5mm O.D. Bushing](https://www.amazon.com/gp/product/B0CRL94TQM?th=1)
* ≥5/8'' 10-32 Bolt
* [Thorlabs CP30 Right-Angle Cage Bracket](https://www.thorlabs.com/thorproduct.cfm?partnumber=CP30)
* [Thorlabs 6mm Piezo Ring Chip](https://www.thorlabs.com/thorproduct.cfm?partnumber=PA44RKW)
* [3 x ER Cage Rods](https://www.thorlabs.com/thorproduct.cfm?partnumber=ER2-P4)

**Electronics**

* [ModularOneTech MOT6701 Current/TEC Controller](https://modularonetech.com/product/mot6701_2525gc_cc/)
* [PiezoDrive PDU150 Piezo Driver](https://www.piezodrive.com/product/pdu150-three-channel-ultra-low-noise-150v-piezo-driver/)
* [DB9 Male](https://www.amazon.com/Extension-copper%EF%BC%8CD-SUB-Connector-Provided-Terminals-Black/dp/B0CG9CWC5Y?crid=1N7K9P1975AS1\&dib=eyJ2IjoiMSJ9.YMRzViJeI2XLRVPi5Bncs3whVizNoVuy-0vS1VoqdO6UP_3hkefehLK904IGVJ7G5P8fBwWzH4pAaZi58FMKeB3AhovQj9l3SwFdiGbNTwpKwhtY1LwKOPvts2KR9hvVwFXne_CxsDdI5nhUDyiCmEedOlNMLGjP0NXHg2CT8C2mcTeL3O3wM3jS3Nx2RFqA0EzWWLbRfTCMcCeYQJcWvQzCFo8XGpMTdjtw7mpCo8O5D0M_G3aIHbAK_adq2ssh_shY5jOCQnLgNm5CS9deX3g-l4jAxAuzCJ2IfML8hg8.8AXOa_stT2lZiTj5BXio_fMJialJEEVMvMGy1aizrs4\&dib_tag=se\&keywords=db9+to+wires\&qid=1719282605\&sprefix=db9+to+wires,aps,92\&sr=8-2\&th=1)
* [DB9 Female](https://www.amazon.com/Extension-copper%EF%BC%8CD-SUB-Connector-Provided-Terminals-Black/dp/B0CG9CWC5Y?crid=1N7K9P1975AS1\&dib=eyJ2IjoiMSJ9.YMRzViJeI2XLRVPi5Bncs3whVizNoVuy-0vS1VoqdO6UP_3hkefehLK904IGVJ7G5P8fBwWzH4pAaZi58FMKeB3AhovQj9l3SwFdiGbNTwpKwhtY1LwKOPvts2KR9hvVwFXne_CxsDdI5nhUDyiCmEedOlNMLGjP0NXHg2CT8C2mcTeL3O3wM3jS3Nx2RFqA0EzWWLbRfTCMcCeYQJcWvQzCFo8XGpMTdjtw7mpCo8O5D0M_G3aIHbAK_adq2ssh_shY5jOCQnLgNm5CS9deX3g-l4jAxAuzCJ2IfML8hg8.8AXOa_stT2lZiTj5BXio_fMJialJEEVMvMGy1aizrs4\&dib_tag=se\&keywords=db9+to+wires\&qid=1719282605\&sprefix=db9+to+wires,aps,92\&sr=8-2\&th=1)

**Accessories**

* [ESD Protection Bracelet ](https://www.amazon.com/STREBITO-Grounding-Adjustable-Antistatic-Electronics/dp/B0BF5JKZ2F)(Strongly Recommended)
* [Thorlabs TO-Can Opener](https://www.thorlabs.com/thorproduct.cfm?partnumber=WR1) (Recommended)
  * [DIY Version](https://hackaday.io/project/25845-to-can-opener)&#x20;
* Optical Power Meter
* [Thorlabs Cage-Alignment Plate](https://www.thorlabs.com/thorproduct.cfm?partnumber=CPA1)
* [Moglabs MWM Wavemeter](https://www.moglabs.com/products/wavemeters-and-pds/mwm)

## Assembly

#### Diode Mount & Collimation

Unscrew the faceplate of the LDM21 diode mount and the diode mounting bracket, [according to page 4 of the LDM21 manual](https://www.thorlabs.com/drawings/187ba69d62dcc25d-C0C8FC10-A342-E7AF-76FC3F9DE220FAC7/LDM21-Manual.pdf). The pinout for the Sharp diode and corresponding socket pinout are shown below.

<div align="center"><figure><img src="../../.gitbook/assets/image (6).png" alt="" width="303"><figcaption></figcaption></figure></div>

<figure><img src="../../.gitbook/assets/image (7).png" alt=""><figcaption></figcaption></figure>

**It is optimal to wear an ESD bracelet while handling a laser diode to prevent burning it out**.&#x20;

**Decapping:** It can be helpful to 'decap' the laser diode using a can-opener. This means removing the front facet of the laser diode, which has a partially reflective mirror in it. This removes the internal cavity and turns the diode into a simple LED rather than a laser. 'Lasing' will only be re-established when you align the grating correctly, i.e. are in feedback mode, and this is a great way to ensure you have achieved feedback. However, this is **optional.**

**Mounting and Collimation:** Pick up the diode carefully by its collar, taking care not to touch the front optical surface. Place it in the LDM21 mount and replace the clamping bracket and the front plate.&#x20;

Turn the current limit of your diode driver all the way down, and then plug in your diode driver and temperature controller to the LDM21. **Put on laser safety glasses.** Slowly increase the current limit until  the diode turns on; this is the **current threshold**.&#x20;

Now, insert the C230TMB-D into the S1TM09 mount and tighten it all the way down. Insert the S1TM09 into the internal SM1 threads on the LDM21 mount. You should mount the LDM21 on a table and point it at an object far away. Rotate the S1TM09 until the laser beam is collimated; [you can find a guide on the details in this video.](https://www.youtube.com/watch?v=OqKrJLNzQ1U) The beam width should be constant over a range of several centimeters.

#### Grating and Piezo

Tighten all the adjustment bolts on the KM05S mount. Unpackage the piezo and pry the two parts of the KM05S apart slightly. Insert the piezo in between the plates under the **horizontal adjustment** side; this side will have a flat inset (the other side has a v-groove).&#x20;

**Put on gloves now. If you get oil from your hands on the diffraction grating, it is no longer usable.** Unpackage the grating and slide it into the KM05S mount, and tighten the set-screw. Place the 10mm spacer into the slot of the CPMA3 bracket, and the KM05S on top of the spacer at roughly a 45° angle. Then, slide the 10-32 bolt in from beneath and screw it into the KM05S mount until very tight. The KM05S should not slide around within the bracket.

Screw two ER cage rods into the LDM21 holes on the bottom. The bottom of the LDM21 is defined by the **fast axis of the diode** (the wider dimension of the beam); the fast axis should be horizontal (i.e. parallel to your table). Slide the CP30 bracket and CPMA3 bracket on together as shown in the CAD.

#### Coarse Alignment

With an alignment tool placed just in front of the collimator, you should be able to see light reflected back onto the alignment tool. This is the back-reflected light from the grating. Using the two knobs on the KM05S, align the back-reflected light into the collimating lens. If your diode is decapped, you will see lasing once feedback is established. At this point, you have aligned your ECDL.

