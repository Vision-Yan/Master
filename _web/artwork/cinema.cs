// Solstice / original procedural matte. Lens coordinates are in frame heights.
// All detail (including the wave reflections) is re-evaluated at final size.
using System;
using System.IO;
using System.Threading.Tasks;
using System.Runtime.CompilerServices;
using static System.Math;

public static class CinemaPlate {
    struct RGB {
        public float R, G, B;
        public RGB(double r, double g, double b) { R=(float)r; G=(float)g; B=(float)b; }
        public static RGB operator +(RGB a, RGB b) { return new RGB(a.R+b.R,a.G+b.G,a.B+b.B); }
        public static RGB operator *(RGB a, double t) { return new RGB(a.R*t,a.G*t,a.B*t); }
    }
    const double horizon=.742, cx=.62, cy=.421, radius=.269;
    static int W,H;
    static RGB[] sky, plate;
    static double[] shore;
    static float[] map=new float[1024*1024];
    static RGB Red=new RGB(1,.024,.008), Flame=new RGB(1,.194,.031), Gold=new RGB(1,.57,.19);
    static RGB Black=new RGB(.0017,.00147,.00192);

    [MethodImpl(MethodImplOptions.AggressiveInlining)]
    static double sat(double v) { return Max(0,Min(1,v)); }
    [MethodImpl(MethodImplOptions.AggressiveInlining)]
    static double smooth(double x){ x=sat(x);return x*x*(3-2*x); }
    [MethodImpl(MethodImplOptions.AggressiveInlining)]
    static double square(double x){return x*x;}
    [MethodImpl(MethodImplOptions.AggressiveInlining)]
    static double noise(double x,double y) {
        int ix=(int)Floor(x),iy=(int)Floor(y);
        double s=x-ix,t=y-iy;
        s=s*s*(3-2*s);t=t*t*(3-2*t);
        int a=ix&1023,b=(ix+1)&1023,c=(iy&1023)<<10,d=((iy+1)&1023)<<10;
        return (map[c+a]*(1-s)+map[c+b]*s)*(1-t)+(map[d+a]*(1-s)+map[d+b]*s)*t;
    }
    static double fbm(double x,double y,int count,double persistence=.52) {
        double value=0,w=.61;
        for(int i=0;i<count;i++){
            value+=w*noise(x,y);
            double u=x; x=1.67*u+1.21*y+17.17; y=-1.21*u+1.67*y+43.33;
            w*=persistence;
        }
        return value;
    }
    // Polar streamers, with independent bands of magnetised plasma
    // bent back over the limb. Sampling the unit circle avoids a polar seam.
    static RGB Sun(double x,double y,double r,double d,double ux,double uy) {
        double spot=Exp(-square(ux+.71)*6-square(uy-.704)*6);
        double lobe=Exp(-square(ux-.79)*4-square(uy+.61)*4);
        double hot=.63+spot*1.9+lobe*.8+.21*ux+.15*uy;
        double arc=noise(ux*6.1,uy*6.1)+.58*noise(ux*19,uy*19);
        double turbulence=fbm(x*12+55,y*12,6);
        double twist=d*(.63*arc+turbulence*.86)+.09*turbulence*Min(1,Abs(d)*14);
        double px=ux+twist*uy, py=uy-twist*ux;
        double rays=fbm(px*29,py*29,6,.72)+.45*fbm(px*140,py*140,4);
        double wisps=fbm(px*6,py*6,5,.61)+.6*turbulence;
        double penumbra=.00105*(1+sat(.44+arc)*.8);
        double disk=smooth(.5+d*H);
        RGB inside=Black*(.34+.32*(uy*.5+.5)*r/radius);
        inside+=Red*(.026*Exp(-Abs(d)*11)*(.48+.38*uy+.18*turbulence));
        double glow=hot*(.16*Exp(-Abs(d)*62)+.20*Exp(-Abs(d)*244));
        RGB halo=Red*glow+Flame*(hot*.20*Exp(-Abs(d)*148));
        double edge=Max(0,d);
        double brush=fbm(x*72+2.7*turbulence,y*72+2.7*turbulence,6,.66);
        double flare=Max(.04,.7+arc*.6+.46*rays+.40*brush);
        double filament=fbm(px*340+brush,py*340+brush,4);
        double fire=hot*Exp(-edge*91/(.52+flare))*(.44+.47*flare+.45*filament);
        double ring=hot*Exp(-Abs(d-penumbra*.36)*790)*(.92+.5*arc+.42*filament);
        RGB light=Flame*(Max(0,fire)*2)+Gold*(Max(0,ring)*7.7);
        light+=Gold*(hot*4.5*Exp(-Abs(d)*1210));
        double plume=Exp(1.40*wisps+.38*rays+arc*.49);
        light+=Red*(hot*.6*plume*Exp(-edge*10));
        light+=Flame*(hot*plume*.30*Exp(-edge*26));
        light+=Red*(.71*hot*Exp(-edge*5));
        light+=Flame*(.14*hot*Exp(-edge*7));
        if(d>0&&d<.11){
            // Thin arches and wispy gaps along the chromosphere. Each fan
            // follows the warp of the magnetic field only close to the rim.
            double n=fbm(ux*147+3.7*brush,uy*147+1.6*brush,5,.7);
            double w=fbm(ux*20.2+1.1*brush,uy*20.2-1.4*brush,4,.62);
            double braid=Max(0,1-Abs(1-2*Abs(w+edge*16-.27*n)));
            double arch=Pow(braid,5)*Exp(-edge*75)*Max(0,arc+n);
            light+=Gold*(arch*.89);
            light+=Flame*(Exp(-edge*66)*Exp((w+n*.58)*1.73)*.35);
        }
        return inside*(1-disk)+halo+light*disk;
    }
    static RGB Atmosphere(double x,double v){
        double y=v-cy,r=Sqrt(x*x+y*y)+1e-14,d=r-radius,ux=x/r,uy=y/r;
        double disk=smooth(.5+d*H);
        double elevation=horizon-v;
        double dusk=Exp(-2.85*x*x);
        double swell=fbm(x*3.7+52,y*5.6-1.7,5);
        double dust=fbm(x*10+22+swell,y*13-4+swell,7,.61);
        double clouds=fbm(x*4.5+swell*.6-57,y*14+swell*1.5+37,8,.64);
        double aerosol=Max(0,.57+.66*swell+.31*clouds+.22*dust);
        double scatter=dusk*(.10+.59*Exp(-Abs(elevation)*5.9));
        RGB c=Black+new RGB(.021,.0037,.006)*(.45+aerosol);
        c+=Red*(scatter*(.39+aerosol*1.45));
        c+=Flame*(Exp(-Abs(elevation)*8.1)*(.073+.34*dusk)*(.93+.28*clouds));
        c=c*disk+Sun(x,y,r,d,ux,uy);
        // Transparent veils in front of the light, becoming a saturated mist
        // over the horizon. Their vertical scale contracts with distance.
        double g=Max(0,horizon-v);
        double f=1/(.11+g);
        double u=x*f*.85;
        double k=Log(.11+g);
        double rolls=fbm(1.7*u,18*k+83,7,.65);
        double veil=fbm(u*3.5+rolls*.5,47*k+swell+rolls*1.1,6,.62)+.22*dust;
        double bank=smooth((.23-g)*5.5)*smooth(.25+rolls*.87+veil*.6);
        double soot=smooth(.30+.58*clouds+.62*dust+.13*swell)*disk;
        soot*=smooth((d-.015)*5.5);
        double ash=fbm(27*x+3.1*swell+1.3*dust,40*y+1.2*clouds+1.4*dust,6,.69);
        double puff=Max(0,ash+.5*clouds-.06);
        c=c*(1-soot*.90)+Red*(.018*soot);
        c+=Flame*(.23*soot*(1-soot)*puff*Exp(-Max(d,0)*2));
        c+=Red*(.17*disk*Exp(-d*3)*puff*puff);
        RGB fog=Red*(.2+.22*dusk)+Flame*((.29+.14*veil)*dusk);
        c=c*(1-bank*.85)+fog*(bank*.9);
        c+=Flame*((.36+.36*rolls+.12*veil)*dusk*Exp(-g*14));
        c+=Gold*(.21*dusk*Exp(-g*22));
        // Eclipse bead and sparse horizontal anamorphic streak.
        double bx=x+radius*.701, by=y-radius*Sqrt(1-.701*.701);
        double br=Sqrt(bx*bx+by*by);
        c+=Gold*(.21*Exp(-br*19)+1.70*Exp(-br*94)+13.2*Exp(-br*244));
        c+=Flame*(.95*Exp(-Abs(by)*580-Abs(bx)*7));
        c+=Red*(.11*Exp(-Abs(by)*1450-Abs(bx)*3));
        c+=Gold*(.29*Exp(-Abs(bx)*860-Abs(by)*42));
        return c;
    }

    // A bank of craggy volcanic ridges. Construct successive slices from
    // back to front; their surface derivatives control grazing sunlight.
    static double Terrain(double x,double z,int range) {
        double s=range*.248;
        double p=x*5.6/(.85+s)+31.4*range+81.53;
        double q=z*1.98-7.19*range;
        double warp=fbm(p*.87,q*.87,3);
        p+=.43*warp; q+=.39*warp;
        double h=0,weight=.63;
        for(int i=0;i<10;i++){
            double ridge=1-Abs(noise(p,q));
            ridge*=ridge;
            h+=ridge*weight;
            double u=p;p=1.94*u+.61*q+19;q=-.61*u+1.94*q+6;
            weight*=.54*(.74+.46*ridge);
        }
        double open=.033+.109*range;
        double a=smooth((Abs(x)+.09*warp-open)/(.38+.06*s));
        double ridgeLine=1-square(2*z-1);
        double crag=(.022+.117*a+.026*s)*(.26+.62*h);
        if (range>=2) crag*=1+.36*noise(x*6.4,range+.86);
        return ridgeLine*(crag+.033*a)-.11*(1-a)*s-.009;
    }
    static void Mountains(int layer){
        double baseLine=.001+.004*Pow(2.35,layer);
        int depth=(int)(H*(.17+.032*layer));
        double[] prev=new double[W],next=new double[W];
        for(int i=0;i<W;i++)prev[i]=1;
        for(int step=0;step<=depth;step++){
            double z=(double)step/depth;
            double water=horizon+baseLine*(.56+z*.84);
            for(int i=0;i<W;i++){
                double x=(i-cx*W)/H;
                next[i]=water-Terrain(x,z,layer);
            }
            for(int i=0;i<W;i++){
                double x=(i-cx*W)/H;
                double v=next[i];
                if(prev[i]>=water)continue;
                double dx=.5*(next[Min(i+1,W-1)]-next[Max(i-1,0)])*H;
                double dz=(v-prev[i])*H*1.2;
                if(dz<0)continue;
                double lit=sat((dx*(-x*1.76)+.37-dz*.21)/Sqrt(1+dx*dx+dz*dz));
                double fog=Exp(-1.14*layer-.56*z-x*x*2.25);
                double height=Max(0,water-v);
                double haze=fog*(.14+.68*Exp(-height*14));
                double mist=smooth(.55+fbm(x*5+layer*21, v*115+4.1*layer, 5, .61));
                haze*=1+(.23+.65*mist)*Exp(-height*51);
                double rim=Pow(lit,2.25)*Exp(-1.4*x*x)*(.82-.12*layer);
                double scree=fbm(218*(x+v*.36),93*v+118*layer,4,.67);
                double face=fbm(38*x+layer*42,50*v+2*scree,4,.55);
                double rubble=sat(.27+.6*scree+.44*face);
                double strata=.33+.67*smooth(.45+.8*noise(v*396+face,x*42));
                rim*=rubble*(.65+1.4*strata);
                RGB rock=Black*(.66+.39*lit)+Red*(.007+.05*lit)*Exp(-.73*layer);
                rock+=Red*(haze*.79)+Flame*(haze*.39);
                rock+=Flame*(rim*(.18+.92*fog));
                rock+=Flame*(haze*rubble*lit*.4);
                rock+=Red*(haze*(.06+.29*rubble)*Exp(-height*18));
                int start=Max(0,(int)(prev[i]*H)),end=Min(H-1,(int)(Min(v,water)*H));
                for(int j=start;j<=end;j++)plate[j*W+i]=rock;
                shore[i]=Max(shore[i],Min(water,v));
            }
            var tmp=prev;prev=next;next=tmp;
        }
    }

    // Sky reflections are sampled through a dispersive field of slopes in
    // world space. Short cross seas break up the longer swells into sparkles.
    static RGB Ocean(double x,double y) {
        double d=Max(.0001,y-horizon);
        double z=1/(d+.025);
        double p=x*z*.68;
        double q=z*1.12;
        double swell=fbm(p*1.25,q*1.3,4);
        double longWave=fbm(3.9*p+7+swell,4.7*q+swell*2,5,.62);
        double chop=fbm(10*p+longWave*1.55,12*q+swell*4+longWave*.68,4,.69);
        double micro=fbm(27*p+chop*1.8,q*27+chop*3.5,3,.72);
        double capillary=fbm(69*p+micro*3.2,59*q+2.4*chop,3,.73);
        double slope=(swell*.51+longWave*.8+chop*.67+micro*.34+capillary*.24);
        double rough=.058+.24*Pow(d,.59);
        double ry=horizon-Abs(d+rough*slope);
        double rx=x+(.016+d*.36)*(chop-.55*longWave+.33*micro+.29*swell);
        int i=Max(0,Min(W-1,(int)(cx*W+rx*H)));
        int j=Max(0,Min((int)(H*horizon)-1,(int)(ry*H)));
        double sunDist=Sqrt(square(rx)+square(ry-cy))-radius;
        double fresnel=Exp(-d*8.7)*(.48+.18*slope);
        double crest=sat(.5+.6*chop-.21*swell);
        RGB c=plate[j*W+i]*Max(.08,fresnel);
        // Secondary rough reflection lobe from the micro-ripple field.
        int jj=Max(0,Min((int)(H*horizon)-1,(int)((ry+.08*micro-.035*chop)*H)));
        c=c*.76+plate[jj*W+i]*(.24*Max(.08,fresnel));
        c+=sky[j*W+i]*(.027*Exp(-Abs(x)*4));
        c+=Flame*(Exp(-Abs(sunDist)*160-Abs(x)*6.4)*(.30+1.25*crest));
        c+=Red*(.026*crest*Exp(-Abs(x)*2));
        c+=Red*(.12*Exp(-d*33-Abs(x)*2));
        double blade=Max(0,.7-capillary+.34*micro+.23*longWave);
        double sheen=Exp(-6*Abs(x))*(.14+.86*Exp(-9*d));
        c+=Flame*(.073*sheen*blade*blade);
        c+=Gold*(.22*Exp(-square((rx+.183)*12)-square((ry-.609)*49))*blade*blade);
        return Black*.72+c;
    }
    // Integrate a narrow shutter footprint in linear radiance. Take more
    // samples across the steep axis of the foreshortened waves.
    static RGB Shimmer(double x,double y) {
        double pixel=1.0/H;
        RGB sum=Ocean(x-.33*pixel,y-.35*pixel);
        sum+=Ocean(x+.33*pixel,y+.35*pixel);
        sum+=Ocean(x+.26*pixel,y-.13*pixel);
        sum+=Ocean(x-.26*pixel,y+.13*pixel);
        return sum*.25;
    }
    // Lens point spread is measured in frame units. A subpixel Gaussian
    // keeps sparse, distant stars stable in the independently rendered plate.
    static void Flecks(){
        var rng=new Random(241907);
        for(int i=0;i<8400;i++){
            double x=(rng.NextDouble()-cx)*2.1,y=rng.NextDouble()*.72;
            double r=Sqrt(x*x+square(y-cy));
            if(r<radius+.005)continue;
            double distance=sat((r-radius)/.39);
            double density=fbm(x*4,y*5,4)+.57;
            if(rng.NextDouble()>density)continue;
            double l=Pow(rng.NextDouble(),6);
            double amount=(.012+.55*l)*(.16+distance)*(.13+.87*smooth((.69-y)*1.9));
            double blur=.00020+.00026*l;
            double size=H*blur;
            double variance=square(size)+.13;
            amount*=square(size)/variance;
            double xp=x*H+cx*W,yp=y*H;
            int span=2+(int)(7*size);
            RGB tint=Gold*(.72+rng.NextDouble()*.6)+new RGB(.08,.14,.28);
            for(int v=Max(0,(int)yp-span);v<=Min(H-1,(int)yp+span);v++){
                for(int u=Max(0,(int)xp-span);u<=Min(W-1,(int)xp+span);u++){
                    double rr=(square(u-xp)+square(v-yp))/variance;
                    double psf=Exp(-.67*rr)+l*.029*Exp(-.05*rr);
                    plate[v*W+u]+=tint*(amount*psf);
                }
            }
        }
    }
    static byte Grade(double x,double grain) {
        double c=255*Sqrt(1-Exp(-Max(0,x)));
        return (byte)Max(0,Min(255,c+grain));
    }
    // Two widths of halation on a quarter-resolution luminance buffer.
    static void Scatter(){
        const int divisor=4;
        int w=(W+3)/4,h=(H+3)/4;
        double[] radiance=new double[w*h],tmp=new double[w*h];
        for(int y=0;y<H;y++)for(int x=0;x<W;x++){
            RGB p=plate[y*W+x];
            double l=.24*p.R+.68*p.G+.08*p.B;
            radiance[(y/divisor)*w+x/divisor]+=Max(0,Min(8,l-.4))/16;
        }
        int narrow=Max(1,H/1200);
        foreach(int width in new[]{narrow,Max(2,H/320)}) {
            int n=2*width+1;
            for(int pass=0;pass<3;pass++) {
                for(int j=0;j<h;j++) {
                    int row=w*j;
                    double sum=0;
                    for(int x=-width;x<w;x++) {
                        sum+=radiance[row+Min(w-1,x+width)];
                        if(x-width>0)sum-=radiance[row+x-width-1];
                        if(x>=0)tmp[row+x]=sum/n;
                    }
                }
                for(int i=0;i<w;i++) {
                    double sum=0;
                    for(int y=-width;y<h;y++) {
                        sum+=tmp[Min(h-1,y+width)*w+i];
                        if(y-width>0)sum-=tmp[(y-width-1)*w+i];
                        if(y>=0)radiance[y*w+i]=sum/n;
                    }
                }
            }
            RGB tint=width==narrow?new RGB(.29,.097,.026):new RGB(.54,.066,.015);
            Parallel.For(0,H,j=>{
                double v=Max(0,(j-1.5)/divisor);
                int y=(int)v,ny=Min(y+1,h-1); v-=y;
                for(int i=0;i<W;i++){
                    double u=Max(0,(i-1.5)/divisor);
                    int x=(int)u,nx=Min(x+1,w-1); u-=x;
                    double a=radiance[y*w+x]*(1-u)+radiance[y*w+nx]*u;
                    double b=radiance[ny*w+x]*(1-u)+radiance[ny*w+nx]*u;
                    plate[j*W+i]+=tint*(a*(1-v)+b*v);
                }
            });
        }
    }
    public static void Render(int height,string raw){
        var rng=new Random(15795);
        for(int i=0;i<map.Length;i++)map[i]=(float)(rng.NextDouble()*2-1);
        H=height; W=(int)Round(height*2.1);
        sky=new RGB[W*H];plate=new RGB[W*H];shore=new double[W];
        var clock=System.Diagnostics.Stopwatch.StartNew();
        Parallel.For(0,(int)(H*horizon)+2,j=>{
            double v=(double)j/H;
            for(int i=0;i<W;i++){
                double x=(i-cx*W)/H;
                sky[j*W+i]=plate[j*W+i]=Atmosphere(x,v);
            }
        });
        Flecks();
        Console.WriteLine("Sky "+clock.Elapsed);
        for(int k=0;k<5;k++)Mountains(k);
        Console.WriteLine("Ridges "+clock.Elapsed);
        Parallel.For((int)(H*horizon),H,j=>{
            for(int i=0;i<W;i++){
                double y=(double)j/H;
                if((y>=shore[i] || plate[j*W+i].R==0)&&y>=horizon)
                    plate[j*W+i]=Shimmer((i-cx*W)/H,y);
            }
        });
        Console.WriteLine("Ocean "+clock.Elapsed);
        Scatter();
        byte[] pixels=new byte[W*H*3];
        Parallel.For(0,H,j=>{
            var local=new Random(4444+j*7727);
            for(int i=0;i<W;i++){
                double v=(double)j/H,x=(i-cx*W)/H;
                double vignette=1-.53*smooth((Abs(x)-.48)*1.5)-.12*smooth((.28-v)*4);
                RGB c=plate[j*W+i]*vignette;
                double grain=(local.NextDouble()+local.NextDouble()-1)*3.2;
                int k=(j*W+i)*3;
                pixels[k]=Grade(c.R,grain);pixels[k+1]=Grade(c.G,grain);pixels[k+2]=Grade(c.B,grain);
            }
        });
        File.WriteAllBytes(raw,pixels);
        Console.WriteLine(W+" x "+H+" in "+clock.Elapsed);
    }
}
