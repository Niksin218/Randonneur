// src/app/packing/page.tsx
'use client';
import {useCallback, useState} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {
  PackingListGeneratorInput,
  getPackingListAction,
  PackingListGeneratorOutputSchema,
} from '@/app/actions';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {useTranslation} from 'react-i18next';
import {Checkbox} from '@/components/ui/checkbox';

function PackingListDisplay({
  list,
}: {
  list: PackingListGeneratorInput | null;
}) {
  const {t} = useTranslation();
  if (!list) return null;

  return (
    <Card className="flex-grow">
      <CardHeader>
        <CardTitle>{t('packing.list.title')}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {Object.entries(list.packingList).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-lg font-semibold text-code-class mb-3 border-b border-border pb-2">
              {category}
            </h3>
            <ul className="space-y-2">
              {items.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Checkbox id={`${category}-${index}`} />
                  <label
                    htmlFor={`${category}-${index}`}
                    className="text-foreground/80"
                  >
                    {item}
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function PackingPage() {
  const {t, i18n} = useTranslation();
  const [list, setList] = useState<PackingListGeneratorInput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<PackingListGeneratorInput>({
    resolver: zodResolver(PackingListGeneratorOutputSchema),
    defaultValues: {
      destination: '',
      tripType: 'beach',
      duration: 5,
      language: i18n.language,
    },
  });

  const onSubmit = useCallback(
    async (data: PackingListGeneratorInput) => {
      setIsLoading(true);
      setList(null);
      try {
        const result = await getPackingListAction({
          ...data,
          language: i18n.language,
        });
        setList(result);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    },
    [i18n.language]
  );

  return (
    <div className="flex flex-col md:flex-row gap-8 p-4 md:p-8">
      <Card className="md:w-1/2 lg:w-1/3">
        <CardHeader>
          <CardTitle
            dangerouslySetInnerHTML={{__html: t('packing.form.title')}}
          ></CardTitle>
          <CardDescription
            dangerouslySetInnerHTML={{__html: t('packing.form.description')}}
          ></CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="destination"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('packing.form.destination')}</FormLabel>
                    <FormControl>
                      <Input
                        placeholder={t('packing.form.destination_placeholder')}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tripType"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('packing.form.trip_type')}</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={t('packing.form.trip_type_placeholder')}
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beach">
                          {t('packing.form.trip_type_options.beach')}
                        </SelectItem>
                        <SelectItem value="city">
                          {t('packing.form.trip_type_options.city')}
                        </SelectItem>
                        <SelectItem value="adventure">
                          {t('packing.form.trip_type_options.adventure')}
                        </SelectItem>
                        <SelectItem value="business">
                          {t('packing.form.trip_type_options.business')}
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="duration"
                render={({field}) => (
                  <FormItem>
                    <FormLabel>{t('packing.form.duration')}</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder={t('packing.form.duration_placeholder')}
                        {...field}
                        onChange={e =>
                          field.onChange(parseInt(e.target.value, 10))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading
                  ? t('packing.form.button_loading')
                  : t('packing.form.button_submit')}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      {isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">
              {t('packing.form.loading_text')}
            </p>
          </div>
        </div>
      )}
      {list && <PackingListDisplay list={list} />}
    </div>
  );
}
