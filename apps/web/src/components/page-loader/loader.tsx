import { BeatLoader } from 'react-spinners';

import { Card, CardContent } from '@components/ui/card';

const Loader = () => {
  return (
    <Card>
      <CardContent className="flex">
        <BeatLoader color="var(--primary)" margin={2} className="mx-auto" />
      </CardContent>
    </Card>
  );
};

export default Loader;
