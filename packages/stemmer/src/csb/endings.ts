/**
 * Word-final contexts, how many letters to cut after each one and what to put
 * back, longest context wins; `^` marks a whole word. See `../table.ts`.
 */
export const ENDINGS: string = `
3 ^bada3ec ^badz3ec ^badzce5ec ^badze4ec ^badzeme6ec ^badzme5ec ^badzta5ec
^beczce2k ^bel1c ^bela2c ^bele2c ^belo2c ^diole2bl ^dredze3g ^dredzego5g
^dredzemu5g ^dredzich5g ^dredzim4g ^dredzima5g ^drego1 ^gotowa3 ^gotowe3 ^gotowech5
^gotowego5 ^gotowim4 ^gotowo3 ^je2bec ^jem3bec ^jes3bec ^jesce5bec ^jesme5bec
^jesta5bec ^koni1 ^konia2 ^koniach4 ^koniama4 ^koniami4 ^koniem3 ^koniom3
^koniow3 ^koniowi4 ^koniu2 ^kuchnie1 ^lasowa3 ^lasowe3 ^lasowech5 ^lasowego5
^lasowemu5 ^lasowim4 ^lasowima5 ^lasowo3 ^mda3bec ^mdze4bec ^mdzece6bec ^mdzeme6bec
^mdzesz6bec ^mdzeta6bec ^oblaczi4ok ^oblaka3ok ^oblakach5ok ^oblakama5ok ^oblakom4ok ^oblakow4ok
^oblakowi5ok ^oblaku3ok ^ogni3dzin ^ognia4dzin ^ogniach6dzin ^ogniama6dzin ^ognie4dzin ^ogniom5dzin
^ogniow5dzin ^ogniowi6dzin ^ogniu4dzin ^partie1 ^petajace4c ^petajaco4c ^petajacy4c ^petala2c
^petale2c ^petalo2c ^petan1c ^petane2c ^petano2c ^petany2c ^petoj2ac ^petojce4ac
^petojme4ac ^petojta4ac ^petol2ac ^pitaja5etac ^pito3etac ^pitoce5etac ^pitom4etac ^pitoma5etac
^pitome5etac ^pitosz5etac ^pitota5etac ^recha2 ^rechach4 ^rechama4 ^reche2 ^rechom3
^rechow3 ^rechowi4 ^rechu2 ^remienia4 ^remieniu4 ^robiaco3 ^robiacy3 ^sa2bec
^sejmach4 ^sejmama4 ^sejme2 ^sejmie3 ^sejmom3 ^sejmow3 ^sejmowi4 ^sena3yn
^senach5yn ^senama5yn ^senie4yn ^senom4yn ^senow4yn ^senowi5yn ^senowie6yn ^serc1k
^serca2k ^sercach4k ^sercama4k ^sercame4k ^sercami4k ^sercem3k ^sercom3k ^sercow3k
^sercu2k ^swiatowita1 ^uszach5ch ^uszama5ch ^usze3ch ^uszom4ch ^uszow4ch ^wiolga2dz
^wiolgo2dz ^zla1i ^zle1i ^zlech3i ^zlego3i ^zlemu3i ^zlo1i aco4n
acu2 acy4n am0 ance2k anim2 ar0 asowi1 asz2j
asza3j asze3j atk0 atu3 awi1 awie2 b0 ba1
bce2i bi1 bice2 bme2i bo1 bta2i c0 ca1
cczi1 ce2t cel0 cen0 co1 cu1 cuch2g d0
da1 dczi1 di1 do1 du1 dze2 dzi3g e1
eca3a ecu3a edze1 ej1 eji2 el2l ema2 en2n
eni4 enia5 eniach7 eniama7 eniom6 eniow6 eniu5 esenie4
ew2w ewi1 f0 fa1 fo1 g0 ga1 gu1
ha1 hi1 ho1 hu1 ia1 iace3 iat2 iata3
iatach5 iatama5 iate3 iatom4 iatow4 iatowi5 ic1 ice2k
ie2 iece3 ienie5 ii1 il1 ila2 ile2 ilo2
ime2 ince1 io1 iona3 ionach5 ionama5 ione3 ionie4
iono3 ionom4 ionow4 ionowi5 iony3 iot2 iota3 iotowi5
isz2 ita2 itczi1 iu1 iw0 iwie2 j0 ja1
jace4n ji1 jo1 ju1 k0 ka1 ko1 ku1
l0 la1 lasowi3 ldze1 ldzi1 len0 li1 lnie1
lo1 lon0i lu1 m2 mo1 n0 na1 ndze3g
ni0 nic0 nim1 niona1 nione1 niono1 niony1 niowi7
no1 nowie6 nu1 ob0i obi0 oma1 omo1a on2
oniowi3 or0 orce2t osce1 oze2g p0 pa1 pi1
piata2 piate2 piato2 po1 poce2 pot1 potu2 pu1
r2r ra1 ratu1 rce2k ri1 ro1 ron0 rtczi3
rtka2 rtkach4 rtkama4 rtkom3 rtkow3 ru1 rwi1 rwie2
rze2 rzeca1 rzece1 s0 sa1 sace1 sacu1 sczi1
so1 su1 szi1 szkowi1 t0 ta1 tce2k ti1
tk1 tkowi4 tku2 to1 trzech4 tu1 uch0 ud0o
uda1o udach3o udama3o ude1o udo0 udom1 udow1 udze2o
ur0 w2 wa1 wia2 wie4 wo1 wu1 y1
z0 za1 zaca2 zat1 zata2 zatach4 zatama4 zatom3
zatow3 zech2 zem4k zi3k zla1e zlo1e znie1 zo1
zu1
`;
